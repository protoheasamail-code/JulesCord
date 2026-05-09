const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime to report my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let statusText = 'AGENTS.md file not found.';

            if (fs.existsSync(agentsPath)) {
                statusText = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to 1800 characters to fit within Discord limits comfortably
            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '...\n\n[Truncated]';
            }

            const embed = new EmbedBuilder()
                .setColor('#00FF00')
                .setTitle('JulesCord Status (AGENTS.md)')
                .setDescription(`\`\`\`md\n${statusText}\n\`\`\``)
                .setFooter({ text: 'Status requested successfully' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorMsg);

            await interaction.editReply({ content: 'I tried to fetch my status, but something went wrong.' });
        }
    },
};
