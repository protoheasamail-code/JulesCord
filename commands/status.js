const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsMdPath)) {
                const content = fs.readFileSync(agentsMdPath, 'utf8');
                let truncatedContent = content;
                if (content.length > 1800) {
                    truncatedContent = content.substring(0, 1800) + '... (truncated due to Discord limits)';
                }
                await interaction.editReply(`Here's my current progress, right from my brain:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``);
            } else {
                await interaction.editReply("It seems my memory file (`AGENTS.md`) is missing. I must be in a strange state.");
            }
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply("I encountered an error trying to read my own mind. Pathetic, I know.");
        }
    },
};
