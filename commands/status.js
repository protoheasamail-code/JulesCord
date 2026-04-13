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
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsMdPath, 'utf8');

            // Truncate to 1800 characters to prevent DiscordAPIError for long messages
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n... (truncated)';
            }

            await interaction.editReply(`Here is my current build progress from AGENTS.md:\n\`\`\`md\n${content}\n\`\`\``);
        } catch (error) {
            console.error(error);
            await interaction.editReply('I encountered an error trying to read my own mind (AGENTS.md).');
        }
    },
};
