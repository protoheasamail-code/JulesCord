const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state (AGENTS.md) and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = "Error: AGENTS.md not found! This should be impossible, how could I forget my own state?";
            }

            // Truncate to avoid Discord's 2000 character limit for messages
            let replyContent = "Here is my current internal state:\n\n```markdown\n" + agentsContent;

            if (replyContent.length > 1800) {
                replyContent = replyContent.substring(0, 1800) + "\n...[truncated due to length]```";
            } else {
                replyContent += "\n```";
            }

            await interaction.editReply({ content: replyContent });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status command:', errorString);

            await interaction.editReply({ content: 'There was an error while trying to read my internal state!' }).catch(() => {});
        }
    },
};
