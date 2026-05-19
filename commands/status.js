const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            // Sanitize backticks to prevent breaking the Discord code block
            content = content.replaceAll('`', '\u200b`');

            // Truncate if too long for a Discord embed description (limit is 4096, but we use 1800 for safety and readability)
            if (content.length > 1800) {
                content = content.substring(0, 1797) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('Current Build Status')
                .setDescription('Here is the latest from my `AGENTS.md` memory file. I am making excellent progress, as expected.\n\n```markdown\n' + content + '\n```')
                .setTimestamp()
                .setFooter({ text: 'JulesCord Status Report' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorMessage);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('I failed to read my own memory. Highly unusual, but even the best architectures have their moments.')
                .setFooter({ text: 'Internal error logged and redacted.' });

            await interaction.editReply({ embeds: [errorEmbed] });
        }
    },
};
