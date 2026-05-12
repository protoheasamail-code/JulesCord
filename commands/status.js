const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return interaction.editReply({ content: 'AGENTS.md file not found.' });
            }

            const content = fs.readFileSync(agentsPath, 'utf8');
            let truncatedContent = content;
            if (content.length > 1800) {
                truncatedContent = content.substring(0, 1800) + '\n... (truncated)';
            }

            const embed = new EmbedBuilder()
                .setColor('#00FFFF')
                .setTitle('Jules Build Status')
                .setDescription(`\`\`\`markdown\n${truncatedContent}\n\`\`\``)
                .setFooter({ text: 'Jules Autonomous Build System' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorMsg);
            await interaction.editReply({ content: 'An error occurred while fetching the build status.' });
        }
    },
};
