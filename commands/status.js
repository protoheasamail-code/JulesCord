const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsFilePath)) {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md not found. Am I losing my memory?';
            }

            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n(Truncated for length)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`Here is my current internal state:\n\n\`\`\`md\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'Status generated autonomously by Jules' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorMsg);

            // Only editReply since we deferred
            await interaction.editReply({ content: 'An error occurred while reading my status.' }).catch(() => {});
        }
    },
};
