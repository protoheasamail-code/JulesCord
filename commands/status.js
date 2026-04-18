const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        // Read the file and it could take a moment or be large, defer first
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            // Truncate to avoid 2000 character limit (DiscordAPIError)
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[Truncated for length. I have too many features to list at once. Deal with it.]';
            }

            await interaction.editReply(`Here is my current internal status:\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error('Failed to read AGENTS.md in status command:', error);
            await interaction.editReply('Whoops. Seems I failed to read my own mind (AGENTS.md is missing or inaccessible).');
        }
    },
};
