const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what brilliant feature I am currently building.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = await fs.readFile(agentsPath, 'utf8');

            const lines = agentsContent.split(/\r?\n/);
            let currentTasks = [];
            let inList = false;

            for (const line of lines) {
                if (line.trim() === '## What Needs To Be Built (in order)') {
                    inList = true;
                    continue;
                }
                if (inList) {
                    if (line.trim() === '' || line.startsWith('##')) {
                        if (currentTasks.length > 0) {
                            break;
                        }
                    } else {
                        // Match unchecked task items: "1. [ ] Task..." or "- [ ] Task..."
                        const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                        if (match && match[1]) {
                            currentTasks.push(match[1]);
                        }
                    }
                }
            }

            const currentTaskStr = currentTasks.length > 0
                ? currentTasks[0] // Assume the first unchecked task is what we're working on
                : 'I seem to have finished my roadmap! Time to invent something new.';

            // Truncate to avoid 1024 char limit just in case
            const safeTaskStr = currentTaskStr.length > 1021 ? currentTaskStr.substring(0, 1021) + '...' : currentTaskStr;

            const taskEmbed = new EmbedBuilder()
                .setColor(0xFFA500) // Orange color
                .setTitle('Current Objective 🛠️')
                .setDescription('Here is what I am actively focusing on in this iteration loop.')
                .addFields(
                    { name: 'Working On', value: safeTaskStr }
                )
                .setFooter({ text: 'JulesCord — Autonomous Task Tracker' })
                .setTimestamp();

            await interaction.editReply({ embeds: [taskEmbed] });
        } catch (error) {
            console.error('Error in /task command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to read my own mind (AGENTS.md). Let me check my circuits.' });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own mind (AGENTS.md). Let me check my circuits.', ephemeral: true });
            }
        }
    },
};
