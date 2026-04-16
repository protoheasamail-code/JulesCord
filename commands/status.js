const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            } catch (fsError) {
                agentsContent = "Oops, I couldn't find my brain (AGENTS.md). It might be missing.";
            }

            // Truncate to 1800 characters to avoid Discord's 2000 character limit
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n... (Content truncated due to my massive intellect and Discord limits)';
            }

            await interaction.editReply({
                content: `Here is my current state file:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``
            });
        } catch (error) {
            // Redact tokens if they accidentally end up in the error
            let errorMessage = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }

            console.error('Error executing /status command:', errorMessage);

            const replyMessage = 'I ran into an issue reading my own mind. Standard error.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: replyMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: replyMessage, ephemeral: true });
            }
        }
    },
};
