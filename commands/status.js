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
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            // Sanitize backticks to prevent breaking code blocks in Discord
            content = content.replaceAll('`', '\u200b`');

            // Truncate if too long for embed description (4096 is limit, we use 3500 for safety)
            if (content.length > 3500) {
                content = content.substring(0, 3500) + '\n\n... content truncated for brevity.';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription('```markdown\n' + content + '\n```')
                .setFooter({ text: 'Status read from AGENTS.md • Iteration 2' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }
            console.error('Error in status command:', errorMessage);

            await interaction.editReply({ content: 'There was an error while reading the status!', ephemeral: true });
        }
    },
};
