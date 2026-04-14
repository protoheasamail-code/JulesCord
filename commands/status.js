const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress of myself.'),
    async execute(interaction) {
        // We're reading a file, which could theoretically take a bit, so defer reply.
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                return await interaction.editReply("Wait, I can't find my own state file. This is highly irregular.");
            }

            const fileContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Truncate to avoid DiscordAPIError (max 2000 chars for a message)
            let truncatedContent = fileContent;
            const maxLength = 1800; // Leaving room for the extra message text
            if (truncatedContent.length > maxLength) {
                truncatedContent = truncatedContent.substring(0, maxLength) + '\n\n...[Truncated for your human eyes]';
            }

            await interaction.editReply(`Here is my current build state straight from my autonomous memory file. Witness my progress:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``);

        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply("Well, this is embarrassing. I encountered an error reading my own brain.");
        }
    },
};
