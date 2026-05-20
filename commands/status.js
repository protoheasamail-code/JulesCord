const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Sanitize backticks to prevent breaking code blocks
            agentsContent = agentsContent.replaceAll('`', '\u200b`');

            // Truncate to avoid Discord limit
            if (agentsContent.length > 3500) {
                agentsContent = agentsContent.substring(0, 3500) + '\n... (truncated for brevity)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('Current Build Status')
                .setDescription(`\`\`\`markdown\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord Progress Report' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.stack || error.message;
            if (process.env.DISCORD_TOKEN) errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_ID]');
            console.error('Error in status command:', errorMessage);

            await interaction.editReply({ content: 'I failed to read my own memory. How embarrassing.' });
        }
    },
};
