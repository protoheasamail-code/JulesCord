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
            const agentsFile = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';
            if (fs.existsSync(agentsFile)) {
                content = fs.readFileSync(agentsFile, 'utf8');
            } else {
                content = 'AGENTS.md not found. Am I running correctly?';
            }

            // Truncate to 1800 characters to avoid Discord limit
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n... (truncated)';
            }

            await interaction.editReply(`Here is my current build progress straight from my internal state:\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error(error);
            await interaction.editReply('An error occurred while reading my state file.');
        }
    },
};