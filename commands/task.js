const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what Jules is currently working on.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            try {
                content = await fs.readFile(agentsFilePath, 'utf8');
            } catch (err) {
                console.error(err);
                return await interaction.editReply("I could not read my memory file. I guess I'm taking a break.");
            }

            // Extract the pending tasks
            const lines = content.split(/\r?\n/);
            const pendingTasks = [];

            for (const line of lines) {
                const match = line.match(/^(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match && match[1]) {
                    pendingTasks.push(match[1]);
                }
            }

            const currentTask = pendingTasks.length > 0 ? pendingTasks[0] : 'No tasks currently pending. I might be plotting something new.';
            let description = `**Current Task:**\n${currentTask}\n\n*I pull this directly from my \`AGENTS.md\` memory. Because I manage my own backlog.*`;

            if (description.length > 4096) {
                description = description.substring(0, 4093) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor('#ffaa00')
                .setTitle("Jules' Current Directive")
                .setDescription(description)
                .setFooter({ text: 'JulesCord • Autonomously generated' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to check my tasks.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to check my tasks.', ephemeral: true });
            }
        }
    },
};
