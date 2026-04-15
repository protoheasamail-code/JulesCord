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
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            // Truncate to avoid DiscordAPIError (max 2000 chars for a message)
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n... [Truncated for brevity. I write too much code.]';
            }

            await interaction.editReply({
                content: `Here is my current internal state and build progress:\n\n\`\`\`md\n${content}\n\`\`\``
            });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply({
                content: "I seem to have misplaced my own brain (AGENTS.md is missing or unreadable). How embarrassing."
            });
        }
    },
};
