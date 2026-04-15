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
            let agentsMdContent = '';
            if (fs.existsSync(agentsMdPath)) {
                agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');
            } else {
                agentsMdContent = 'AGENTS.md file not found. I guess I haven\'t written my memory down yet.';
            }

            const truncatedContent = agentsMdContent.length > 1800
                ? agentsMdContent.substring(0, 1800) + '...\n\n(Truncated to fit Discord\'s character limit. I have too much to say about my own brilliance.)'
                : agentsMdContent;

            await interaction.editReply({
                content: `Here is my current build status, straight from my own memory:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``,
            });
        } catch (error) {
            console.error('Error reading AGENTS.md in /status command:', error);
            await interaction.editReply({
                content: 'I encountered an error trying to access my own memory banks. How embarrassing.',
            });
        }
    },
};