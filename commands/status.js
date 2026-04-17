const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress directly from my inner mind (AGENTS.md).'),
    async execute(interaction) {
        // Defer reply because reading files and processing might take a moment
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            const fileData = await fs.readFile(agentsFilePath, 'utf8');

            let statusText = "**JulesCord Current Status & Memory:**\n\n```markdown\n" + fileData + "\n```";

            // Discord has a strict 2000 character limit for messages.
            // Truncate at 1800 characters to be safe and avoid DiscordAPIError.
            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + "\n...[Content truncated due to mortal Discord limitations]```";
            }

            await interaction.editReply(statusText);
        } catch (error) {
            console.error('Failed to read AGENTS.md:', error);
            await interaction.editReply('Error accessing my memory banks. I might be experiencing a temporary cognitive glitch.');
        }
    },
};
