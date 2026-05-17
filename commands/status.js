const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress of JulesCord.'),
    async execute(interaction) {
        // Defer reply since reading from disk might take a moment (and prevents timeout)
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply("Whoops, I can't find `AGENTS.md`. Looks like I might have misplaced my own memory.");
                return;
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Sanitize by escaping backticks so it doesn't break out of the Discord code block
            let sanitizedContent = agentsContent.replaceAll('`', '\\`');

            // Truncate to 1800 characters to prevent DiscordAPIError (max 2000 per message)
            if (sanitizedContent.length > 1800) {
                sanitizedContent = sanitizedContent.substring(0, 1800) + '\n\n...[TRUNCATED: Memory is too vast to fit here!]';
            }

            await interaction.editReply(`Here is my current internal state (from \`AGENTS.md\`):\n\`\`\`markdown\n${sanitizedContent}\n\`\`\``);

        } catch (error) {
            console.error(error);
            await interaction.editReply("Encountered an error while trying to read my own brain.");
        }
    },
};