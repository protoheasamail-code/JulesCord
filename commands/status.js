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
            let content = fs.readFileSync(agentsFile, 'utf8');

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '... (truncated)';
            }

            await interaction.editReply(`Here is my current status, straight from my memory file:\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error(error);
            await interaction.editReply('I encountered an error trying to read my state file. Even geniuses have off days.');
        }
    },
};
