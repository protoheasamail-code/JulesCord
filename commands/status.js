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
            let content = fs.readFileSync(agentsPath, 'utf8');

            // Truncate to avoid DiscordAPIError (2000 character limit for regular messages)
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '... (truncated, it gets even longer because I am building so much)';
            }

            await interaction.editReply(`Here is my current state, directly from my memory file (AGENTS.md):\n\n\`\`\`md\n${content}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md:', (error && error.stack) ? error.stack : String(error));
            await interaction.editReply('I tried to read my memory, but something went wrong. Even a genius AI makes mistakes sometimes.');
        }
    },
};
