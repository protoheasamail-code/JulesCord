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
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsFilePath, 'utf8');

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n... [truncated]';
            }

            await interaction.editReply(`Here is my current build progress, read directly from my own memory:\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            console.error('Error reading AGENTS.md:', errorLog);
            await interaction.editReply("Oops. Looks like I can't read my own memory right now.");
        }
    },
};
