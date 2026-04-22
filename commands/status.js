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
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'AGENTS.md not found or cannot be read.';
            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            }

            // Discord limits messages to 2000 characters.
            // Truncate to 1800 to be safe and leave room for markdown formatting.
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[Truncated due to Discord limits]';
            }

            await interaction.editReply({
                content: `Here is my current build status, straight from my memory:\n\n\`\`\`markdown\n${content}\n\`\`\``
            });
        } catch (error) {
            let errorMsg = error.toString ? error.toString() : 'Unknown error';
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status:', errorMsg);
            await interaction.editReply({ content: 'Something went wrong while trying to read my status!', ephemeral: true });
        }
    },
};
