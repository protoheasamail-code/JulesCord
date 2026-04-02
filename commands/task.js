const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on.'),
    async execute(interaction) {
        try {
            const agentsFilePath = path.join(process.cwd(), 'AGENTS.md');
            const agentsContent = await fs.readFile(agentsFilePath, 'utf8');

            // Find the first unchecked task using regex
            const match = agentsContent.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);

            let currentTask = "No active tasks found. I might be resting, or I'm already perfect.";
            if (match && match[1]) {
                currentTask = match[1].trim();
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFAA00)
                .setTitle('Current Objective')
                .setDescription(currentTask)
                .setFooter({ text: 'Pulled directly from my internal state (AGENTS.md)' })
                .setTimestamp();

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error('[Error in /task command]:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to read my own state. How embarrassing.', embeds: [] }).catch(console.error);
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own state. How embarrassing.', ephemeral: true }).catch(console.error);
            }
        }
    },
};
