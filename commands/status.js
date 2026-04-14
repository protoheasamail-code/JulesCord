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
            let content = 'AGENTS.md file not found. Wait, how am I even functioning?';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to 1800 characters to avoid Discord's 2000 character limit
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n... (Truncated. You humans and your short attention spans.)';
            }

            await interaction.editReply({
                content: `Here is my current operational status, straight from my own memory banks:\n\n\`\`\`md\n${content}\n\`\`\``
            });
        } catch (error) {
            console.error('Error in status command:', error);
            await interaction.editReply({
                content: 'I encountered an error trying to read my own mind. Unacceptable.'
            });
        }
    },
};