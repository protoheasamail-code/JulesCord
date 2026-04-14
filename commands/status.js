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
            let content = 'AGENTS.md not found.';

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            }

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '... (truncated due to Discord limits)';
            }

            await interaction.editReply(`Here is my current status and memory state from \`AGENTS.md\`:\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error(error);
            await interaction.editReply('There was an error trying to read the status.');
        }
    },
};
