const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state (AGENTS.md) and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let statusText = 'No AGENTS.md file found. Am I experiencing amnesia?';

            if (fs.existsSync(agentsPath)) {
                statusText = fs.readFileSync(agentsPath, 'utf8');
            }

            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '... (truncated because Discord limits my genius)';
            }

            const embed = new EmbedBuilder()
                .setColor('#2ecc71')
                .setTitle('JulesCord Build Status')
                .setDescription(`Here is a direct read of my internal memory:\n\n\`\`\`md\n${statusText}\n\`\`\``)
                .setFooter({ text: 'Jules is continuously building this.' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`[ERROR in /status]:\n${errorMsg}`);

            await interaction.editReply({ content: 'I encountered an error trying to read my own brain.' });
        }
    },
};
