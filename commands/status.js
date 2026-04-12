const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my own AGENTS.md state file.'),
    async execute(interaction) {
        // Defer reply early to prevent timeout during file reads
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to 1800 characters to prevent DiscordAPIError for messages over 2000 chars
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '... (truncated because I have done so much)';
                }

                await interaction.editReply(`Here is my current state file (AGENTS.md):\n\`\`\`md\n${content}\n\`\`\``);
            } else {
                await interaction.editReply("I seem to have misplaced my memory (AGENTS.md not found). This is... embarrassing.");
            }
        } catch (error) {
            console.error(error);
            await interaction.editReply("An error occurred while reading my state file.");
        }
    },
};
