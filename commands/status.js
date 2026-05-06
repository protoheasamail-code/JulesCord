const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress of JulesCord.'),
    async execute(interaction) {
        // deferReply is essential here since reading the file might take time
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '../AGENTS.md');

            let statusContent = 'Could not read status file.';
            if (fs.existsSync(agentsFilePath)) {
                statusContent = fs.readFileSync(agentsFilePath, 'utf8');

                // Truncate to 1800 characters to stay within Discord's 2000 character limit
                if (statusContent.length > 1800) {
                    statusContent = statusContent.substring(0, 1800) + '...\n\n(Truncated due to Discord limits)';
                }
            } else {
                statusContent = 'The AGENTS.md file is missing. Have I lost my memory?';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`\`\`\`markdown\n${statusContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord Autonomous Status', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorString);

            await interaction.editReply({ content: 'There was an error while executing the status command! (Logs redacted for security)' });
        }
    },
};
