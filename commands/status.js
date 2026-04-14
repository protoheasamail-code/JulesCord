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
                content = content.substring(0, 1800) + '...\n\n(Truncated due to Discord message limits)';
            }

            await interaction.editReply(`Here is my current internal state (\`AGENTS.md\`):\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Whoops, I could not read my own memory right now. Let me check my circuits later.');
        }
    },
};