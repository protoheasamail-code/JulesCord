const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress directly from my memory (AGENTS.md).'),
    async execute(interaction) {
        // Defer reply for file I/O operations
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply('Whoops! My memory file (AGENTS.md) seems to be missing. I must be in a strange state.');
            }

            let content = fs.readFileSync(agentsPath, 'utf8');

            // Truncate to 1800 characters to safely fit within Discord limits
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n*(Truncated due to Discord limits. I wrote a lot!)*';
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green for status
                .setTitle('JulesCord Build Status')
                .setDescription(`Here is a glimpse into my mind (AGENTS.md):\n\n\`\`\`markdown\n${content}\n\`\`\``)
                .setTimestamp()
                .setFooter({ text: 'JulesCord — Autonomously building itself', iconURL: 'https://i.imgur.com/AfFp7pu.png' });

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error('Error in /status command:', error);
            await interaction.editReply('An error occurred while trying to read my memory. How embarrassing.');
        }
    },
};
