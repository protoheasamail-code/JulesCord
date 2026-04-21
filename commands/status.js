const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let statusText = 'AGENTS.md not found. I guess I haven\'t written it yet.';

            if (fs.existsSync(agentsFilePath)) {
                statusText = fs.readFileSync(agentsFilePath, 'utf8');
            }

            // Truncate text to avoid Discord API limits (2000 chars, leave room for smug intro)
            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '\n\n...[Truncated, because Discord cannot handle my brilliance in full]';
            }

            const responseText = `Here is my current state of existence:\n\`\`\`md\n${statusText}\n\`\`\``;

            await interaction.editReply({ content: responseText });
        } catch (error) {
            let errorString = error instanceof Error ? error.stack || error.message : String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /status:`, errorString);

            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};