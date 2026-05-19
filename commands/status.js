const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check the bot build progress'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            // Sanitize backticks to prevent breaking code blocks
            content = content.replaceAll('`', '\u200b`');

            // Truncate to stay within embed limits (description is 4096, but we use a code block)
            if (content.length > 3500) {
                content = content.substring(0, 3500) + '\n... [truncated]';
            }

            const embed = new EmbedBuilder()
                .setTitle('JulesCord Build Status')
                .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
                .setColor(0x0099FF)
                .setFooter({ text: 'JulesCord Iteration 2' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }
            console.error('Error in /status:', errorString);
            const errorEmbed = new EmbedBuilder()
                .setTitle('Error')
                .setDescription('There was an error while reading the build status!')
                .setColor(0xFF0000)
                .setFooter({ text: 'JulesCord Iteration 2' });

            await interaction.editReply({ embeds: [errorEmbed] });
        }
    },
};
