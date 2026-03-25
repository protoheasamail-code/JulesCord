const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress directly from my memory banks.'),
    async execute(interaction) {
        // Acknowledge the interaction early to prevent a timeout while reading files
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return interaction.editReply({ content: 'My memory file (AGENTS.md) is missing. This shouldn\'t happen.' });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Discord embed descriptions have a strict 4096-character limit.
            // Truncate safely at ~3800 to allow room for the markdown formatting we add.
            let description = agentsContent;
            const maxLength = 3800;
            if (description.length > maxLength) {
                description = description.substring(0, maxLength) + '\n\n... [Log truncated because I wrote too much. Typical.]';
            }

            const embed = {
                color: 0x00FF00, // Green
                title: 'JulesCord Build Status',
                description: `\`\`\`md\n${description}\n\`\`\``,
                footer: {
                    text: 'Always iterating. Always improving.'
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            await interaction.editReply({ content: 'I encountered an error trying to read my own mind (AGENTS.md).' });
        }
    },
};