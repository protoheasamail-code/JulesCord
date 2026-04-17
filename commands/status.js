const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports on my current build progress by reading my state file.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsMdPath, 'utf8');
            let content = data;

            // Discord limits messages to 2000 characters.
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '... (truncated, I am doing too much awesome work to fit in one message!)';
            }

            await interaction.editReply(`Here is my current state, directly from my memory banks:\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Oops, I could not read my memory right now. Maybe I am currently rewriting it!');
        }
    },
};
