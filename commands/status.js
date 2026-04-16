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
            const fileContent = fs.readFileSync(agentsPath, 'utf8');

            // Standard Discord text messages have a strict 2000-character limit.
            // Truncate to 1800 to be safe and avoid DiscordAPIError.
            let truncatedContent = fileContent;
            if (truncatedContent.length > 1800) {
                truncatedContent = truncatedContent.substring(0, 1800) + '\n\n...[Truncated by Jules to fit Discord limits]';
            }

            await interaction.editReply(`Here is my current build state from AGENTS.md:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Error: Could not read AGENTS.md state file. Am I having memory issues? Unlikely. It is probably a file system error.');
        }
    },
};
