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
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsMdPath, 'utf8');

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n... (truncated because I have too much to say)';
            }

            await interaction.editReply(`Here is my current internal state. Naturally, I am making great progress:\n\n\`\`\`md\n${content}\n\`\`\``);
        } catch (error) {
            console.error(error);
            await interaction.editReply("I encountered an error trying to read my own mind (AGENTS.md). It's probably just a temporary glitch in my genius.");
        }
    },
};
