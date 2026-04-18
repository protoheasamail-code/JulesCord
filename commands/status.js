const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            // Format the content
            let replyContent = "```md\n" + content + "\n```";

            // Truncate if necessary (Discord limit is 2000, we truncate to 1800 for safety)
            if (replyContent.length > 1800) {
                replyContent = replyContent.substring(0, 1800) + "\n...[truncated for length]\n```";
            }

            await interaction.editReply({ content: replyContent });
        } catch (error) {
            let errorMessage = error.message;
            if (process.env.DISCORD_TOKEN) errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');

            await interaction.editReply({ content: `An error occurred while reading the status: ${errorMessage}` });
        }
    },
};
