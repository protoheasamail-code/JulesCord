const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Shows the current status of my autonomous build process.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'It seems my memory file is missing. How peculiar.';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            }

            let truncatedContent = content;
            if (truncatedContent.length > 1800) {
                truncatedContent = truncatedContent.substring(0, 1800) + '\n\n...[Content truncated because I wrote too much brilliance]';
            }

            const response = `Here is my current internal state, directly from my memory banks:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\`\nNaturally, I'm making excellent progress.`;

            await interaction.editReply({ content: response });

        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /status command: ${errorString}`);

            await interaction.editReply({ content: 'Ah, a minor hiccup while accessing my memory banks. Even perfection has its moments.' });
        }
    },
};
