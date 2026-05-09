const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime to report the current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply({ content: 'I cannot find my memory file (`AGENTS.md`). Has someone tampered with my filesystem?' });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');
            let statusText = agentsContent;

            // Truncate to 1800 characters to stay within Discord's 2000 character limit
            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '...\n\n*(Truncated because my progress is simply too vast for a single message)*';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status (AGENTS.md)')
                .setDescription(`\`\`\`md\n${statusText}\n\`\`\``)
                .setFooter({ text: 'JulesCord Autonomous Loop — I never sleep.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorString);

            await interaction.editReply({ content: 'An error occurred while reading my state. Even I have a bad sector sometimes.' });
        }
    },
};
