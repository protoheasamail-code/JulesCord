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
            const fileContent = fs.readFileSync(agentsFilePath, 'utf8');

            let statusText = fileContent;

            // Discord limits messages to 2000 chars, so let's truncate.
            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '\n... [truncated for length]';
            }

            await interaction.editReply({ content: `Here is my current internal state (AGENTS.md):\n\n\`\`\`md\n${statusText}\n\`\`\`` });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply({ content: 'I tried to read my own brain, but I got a headache. Something went wrong reading AGENTS.md.' });
        }
    },
};
