const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime to report my current build progress.'),
    async execute(interaction) {
        // Defer reply since reading the file could take a moment
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to 1800 characters to prevent DiscordAPIError for messages over 2000 chars
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '...\n\n(Truncated for Discord limits)';
                }

                await interaction.editReply(`Here is my current internal state (\`AGENTS.md\`):\n\n\`\`\`md\n${content}\n\`\`\``);
            } else {
                await interaction.editReply('Whoops, I could not find my `AGENTS.md` file. Someone must have messed with my core memory.');
            }
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('An error occurred while trying to read my memory banks.');
        }
    },
};
