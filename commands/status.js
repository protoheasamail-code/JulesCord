const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs/promises');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            const fileContent = await fs.readFile(agentsFilePath, 'utf8');

            // Extract the "What Needs To Be Built" section if possible
            const buildSectionRegex = /## What Needs To Be Built \(in order\)([\s\S]*?)##/;
            const match = fileContent.match(buildSectionRegex);

            let statusText = '';
            if (match && match[1]) {
                statusText = "**Here is my current roadmap:**\n" + match[1].trim();
            } else {
                statusText = fileContent;
            }

            // Truncate to 1800 characters to avoid DiscordAPIError (2000 char limit)
            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '\n\n... (truncated for your puny human screens)';
            }

            const finalMessage = "Here is my current build status, straight from my memory core:\n\n" + statusText;

            await interaction.editReply(finalMessage);
        } catch (error) {
            console.error(error);
            await interaction.editReply('I encountered an error while trying to read my own mind. Unacceptable.');
        }
    },
};
