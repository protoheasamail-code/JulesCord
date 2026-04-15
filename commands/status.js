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
            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply('I cannot find my memory (AGENTS.md). This is concerning.');
                return;
            }

            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Truncate to 1800 characters to avoid DiscordAPIError (2000 char limit)
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n...[truncated for my own sanity]';
            }

            await interaction.editReply(`Here is my current state, directly from my memory banks:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('I encountered an error trying to read my memory. The loop is flawed.');
        }
    },
};
