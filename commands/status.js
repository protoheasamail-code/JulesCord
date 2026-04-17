const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsFilePath)) {
                let content = fs.readFileSync(agentsFilePath, 'utf8');

                // Truncate to avoid exceeding Discord's 2000-character limit for messages
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n... (truncated because I have done so much work)';
                }

                await interaction.editReply(`Here is my current state, directly from my memory file (AGENTS.md):\n\n\`\`\`md\n${content}\n\`\`\``);
            } else {
                await interaction.editReply("It seems I cannot find my AGENTS.md file. This is highly unusual for an intelligence of my caliber.");
            }
        } catch (error) {
            console.error("Error reading AGENTS.md:", error);
            await interaction.editReply("An error occurred while trying to read my memory file.");
        }
    },
};
