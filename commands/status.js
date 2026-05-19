const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = 'No status found.';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to avoid Discord limit
            const maxLength = 1800;
            if (agentsContent.length > maxLength) {
                agentsContent = agentsContent.substring(0, maxLength) + '\n\n... (content truncated for brevity)';
            }

            // Sanitize backticks to prevent breaking out of code block
            const sanitizedContent = agentsContent.replaceAll('`', '\u200b`');

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Project Status: JulesCord')
                .setDescription(`\`\`\`markdown\n${sanitizedContent}\n\`\`\``)
                .setFooter({ text: 'Status retrieved autonomously • JulesCord', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorMessage = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status:', errorMessage);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Status Error')
                .setDescription('I failed to read my own status file. How embarrassing. I blame the hardware.')
                .setFooter({ text: 'JulesCord Error Handling' });

            await interaction.editReply({ embeds: [errorEmbed] });
        }
    },
};
