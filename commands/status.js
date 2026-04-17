const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my internal state.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            // Truncate to avoid hitting Discord's 2000 character limit
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n... (truncated for length)';
            }

            await interaction.editReply(`Here is what I am currently working on. Impressive, I know:\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('I encountered an error trying to read my own state. This is embarrassing.');
        }
    },
};
