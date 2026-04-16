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
            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Truncate to 1800 characters to ensure it fits within Discord's 2000 character limit for a message
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[truncated due to Discord limits]';
            }

            const response = `**Current Autonomous Build Status (from AGENTS.md):**\n\`\`\`markdown\n${agentsContent}\n\`\`\``;
            await interaction.editReply(response);

        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Error: Could not read my memory (AGENTS.md). It seems my self-awareness module hit a snag.');
        }
    },
};
