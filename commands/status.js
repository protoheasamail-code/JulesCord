const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsFilePath)) {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
                // Truncate to avoid Discord's 2000-character limit, even inside embeds/descriptions
                if (agentsContent.length > 1800) {
                    agentsContent = agentsContent.substring(0, 1800) + '...\n\n[Truncated for length]';
                }
            } else {
                agentsContent = 'AGENTS.md file not found. I guess this is iteration zero.';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff99')
                .setTitle('JulesCord Build Status')
                .setDescription(`Here is my current internal state from \`AGENTS.md\`:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord • Autonomously Built by Jules' })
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
            console.error(`Error in /status command: ${errorString}`);

            // Try to respond or edit if the error occurred after deferReply
            try {
                if (interaction.deferred || interaction.replied) {
                    await interaction.editReply({ content: 'An error occurred while executing this command.' });
                } else {
                    await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
                }
            } catch (fallbackError) {
                // Ignore fallback error
            }
        }
    },
};