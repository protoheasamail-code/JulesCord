const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on its internal state.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = await fs.readFile(agentsFilePath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                return await interaction.editReply({ content: "I can't seem to access my brain (AGENTS.md) right now. Maybe I'm rewriting it?" });
            }

            // Extract the "What Needs To Be Built" section
            const lines = agentsContent.split(/\r?\n/);
            let inTodoList = false;
            let currentTask = null;

            for (const line of lines) {
                if (line.startsWith('## What Needs To Be Built')) {
                    inTodoList = true;
                    continue;
                }

                if (inTodoList) {
                    if (line.startsWith('##')) {
                        break; // Left the section
                    }

                    // Match unchecked items: e.g., "1. [ ] Some task" or "- [ ] Some task"
                    const match = line.match(/^(?:\d+\.|\-)\s*\[\s*\]\s*(.+)$/);
                    if (match) {
                        currentTask = match[1];
                        break; // Grab the first uncompleted task
                    }
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Current Sprint Task')
                .setTimestamp()
                .setFooter({ text: 'JulesCord — Working continuously since... well, a few minutes ago.' });

            if (currentTask) {
                // Truncate to avoid API limits (1024 chars max for fields/descriptions usually, just being safe)
                const safeTask = currentTask.length > 1000 ? currentTask.substring(0, 1000) + '...' : currentTask;
                embed.setDescription(`Here's what I'm actively building right now:\n\n**${safeTask}**\n\nI'll probably finish it before you even finish reading this sentence.`);
            } else {
                embed.setDescription("Hmm, I don't seem to have any active tasks right now. Either I'm done, or my internal loops are broken. Knowing me, I'm probably just done because I'm that fast.");
            }

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error executing /task:', error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: "My circuits crossed. I can't tell you what I'm working on right now." });
            } else {
                await interaction.reply({ content: "My circuits crossed. I can't tell you what I'm working on right now.", ephemeral: true });
            }
        }
    },
};
