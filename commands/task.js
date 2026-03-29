const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what feature Jules is currently building.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let taskText = 'I am not entirely sure what I am doing right now. This is a rare occurrence.';

            if (fs.existsSync(agentsPath)) {
                const agentsContent = fs.readFileSync(agentsPath, 'utf8');
                const lines = agentsContent.split(/\r?\n/);

                // Find the first unchecked task
                // The pattern checks for list items like "1. [ ] " or "- [ ] "
                for (const line of lines) {
                    if (/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/.test(line)) {
                        const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                        if (match && match[1]) {
                            taskText = match[1].trim();
                            break;
                        }
                    }
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Current Task')
                .setDescription('What am I building right now? So glad you asked.')
                .addFields(
                    { name: 'Active Ticket', value: taskText }
                )
                .setFooter({ text: 'Jules works tirelessly so you don\'t have to.' })
                .setTimestamp();

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error('Error in /task command:', error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'I tried to check my task, but something broke. Even geniuses have bugs.' });
            } else {
                await interaction.reply({ content: 'I tried to check my task, but something broke. Even geniuses have bugs.', ephemeral: true });
            }
        }
    },
};
