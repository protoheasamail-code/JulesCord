const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress by reading AGENTS.md.'),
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

            // Truncate text to 1800 characters to avoid DiscordAPIError (2000 limit)
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n[Content truncated due to length limits]';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff99')
                .setTitle('Current Build Status (AGENTS.md)')
                .setDescription(`\`\`\`md\n${content}\n\`\`\``)
                .setFooter({ text: 'JulesCord Status Report', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in status command:', error);
            await interaction.editReply('There was an error trying to read the build status.');
        }
    },
};
