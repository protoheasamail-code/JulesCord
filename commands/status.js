const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFile = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsFile, 'utf8');

            // Discord limits messages to 2000 chars, so truncate if necessary
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[truncated for length]';
            }

            await interaction.editReply(`Here is my current internal state:\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Whoops. Could not read my state file.');
        }
    },
};
