const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '...\n\n(Truncated for length)';
                }
            } else {
                content = 'AGENTS.md not found. Am I experiencing amnesia?';
            }

            const embed = new EmbedBuilder()
                .setColor('#00FFFF')
                .setTitle('Jules Status Report')
                .setDescription(`Here is my current internal state:\n\n\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'Status from AGENTS.md' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status:', errorMsg);

            await interaction.editReply({ content: 'An error occurred while attempting to read my status.' });
        }
    },
};
