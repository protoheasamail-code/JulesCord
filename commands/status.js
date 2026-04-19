const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = 'AGENTS.md not found. Am I still in the early stages?';
            }

            let message = "Here is my current status, as requested. Don't worry, I know what I'm doing:\n\n```markdown\n" + content + "\n```";

            if (message.length > 1800) {
                message = message.substring(0, 1800) + "\n...[truncated because I've done too much]```";
            }

            await interaction.editReply(message);
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status command:', errorMsg);
            try {
                if (interaction.deferred) {
                    await interaction.editReply("An error occurred while fetching my status. I probably hit a rate limit or a bug. Don't worry, I'll fix it eventually.");
                } else {
                    await interaction.reply("An error occurred while fetching my status. I probably hit a rate limit or a bug. Don't worry, I'll fix it eventually.");
                }
            } catch (e) {}
        }
    },
};
