const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsMdPath, 'utf8');

            // Extract the "What Needs To Be Built" and "Current Status" sections if possible
            // For now we'll just send the file content truncated to fit in a message
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\\n...[Truncated by Jules to fit in Discord, because I generate too much progress]';
            }

            await interaction.editReply(`Here is my current state file (AGENTS.md):\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error(error);
            await interaction.editReply('I encountered an error reading my own state file. This is highly unusual for an agent of my caliber.');
        }
    },
};