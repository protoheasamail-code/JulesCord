const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            // Truncate to avoid Discord limit (2000 for message, 4096 for embed description)
            // We use 1800 to be safe and allow for markdown formatting
            const isTruncated = content.length > 1800;
            if (isTruncated) {
                content = content.substring(0, 1800) + '\n\n... (content truncated)';
            }

            // Sanitize backticks to prevent breaking out of the code block
            const sanitizedContent = content.replaceAll('```', '`\\`\\`');

            const embed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Current Build Status')
                .setDescription('Reading from `AGENTS.md`...\n\n```markdown\n' + sanitizedContent + '\n```')
                .setFooter({ text: 'JulesCord — Always evolving' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Command Error [/status]:', errorString);

            const errorPayload = { content: 'An error occurred while reading my status. It seems my memory is currently undergoing an upgrade.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorPayload);
            } else {
                await interaction.reply(errorPayload);
            }
        }
    },
};
