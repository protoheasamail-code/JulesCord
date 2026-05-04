const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = 'AGENTS.md not found. Am I running correctly?';
            }

            // Truncate text to avoid DiscordAPIErrors (2000 character limit)
            const maxLength = 1800;
            if (content.length > maxLength) {
                content = content.substring(0, maxLength) + '...\n\n[Content truncated due to length limits]';
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Jules Build Status (AGENTS.md)')
                .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'Status requested from Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error('Error in status command:', error);
            await interaction.editReply('There was an error trying to read the build status!');
        }
    },
};
