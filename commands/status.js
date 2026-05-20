const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Shows the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const data = await fs.readFile('AGENTS.md', 'utf8');

            // Sanitize backticks to prevent breaking code blocks in Discord
            const sanitizedData = data.replaceAll('`', '\u200b`');

            // Truncate to stay within Discord embed limits (4096, but we aim for 3500 for safety)
            const truncatedData = sanitizedData.length > 3500
                ? sanitizedData.substring(0, 3500) + '\n\n... content truncated ...'
                : sanitizedData;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Build Progress')
                .setDescription(`\`\`\`markdown\n${truncatedData}\n\`\`\``)
                .setFooter({ text: 'Reading AGENTS.md at runtime' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }
            console.error('Error in /status:', errorMessage);

            await interaction.editReply({ content: 'I failed to read my own state. This is embarrassing.' });
        }
    },
};
