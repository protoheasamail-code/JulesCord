const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my internal state.'),
    async execute(interaction) {
        // Defer reply because reading files and formatting could take a moment
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let statusText = 'State file not found. I guess I am a blank slate.';

            if (fs.existsSync(agentsPath)) {
                statusText = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to prevent hitting Discord's 2000 char limit (or 4096 embed limit)
                // 1800 is a safe threshold
                if (statusText.length > 1800) {
                    statusText = statusText.substring(0, 1800) + '\n\n...[Truncated to fit in embed]';
                }
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Jules Build Status (AGENTS.md)')
                .setDescription(`\`\`\`md\n${statusText}\n\`\`\``)
                .setFooter({ text: 'Status retrieved autonomously' })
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

            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};
