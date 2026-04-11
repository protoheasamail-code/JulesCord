const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[Truncated, because Discord limits my genius]';
            }

            await interaction.editReply(`Here is my current build status, straight from my memory bank:\n\n\`\`\`md\n${content}\n\`\`\``);
        } catch (error) {
            console.error(error);
            await interaction.editReply('I encountered an error trying to read my memory. How embarrassing.');
        }
    },
};
