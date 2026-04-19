const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of the bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = 'Could not read AGENTS.md. Perhaps my memory is fleeting...';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to 1800 chars to avoid Discord API limits
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[Truncated for your mortal limits]';
            }

            const replyContent = `**My Current Build Status:**\n\`\`\`markdown\n${agentsContent}\n\`\`\``;

            await interaction.editReply({ content: replyContent });
        } catch (error) {
            let errorString = String(error.stack || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /status command:\n${errorString}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to read my own mind.' });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own mind.', ephemeral: true });
            }
        }
    },
};
