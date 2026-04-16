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
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = 'AGENTS.md not found. Am I experiencing amnesia?';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to avoid DiscordAPIError (max 2000 chars for standard message)
            if (agentsContent.length > 1700) {
                agentsContent = agentsContent.substring(0, 1700) + '\\n...[Content truncated. I am doing too much work, evidently.]';
            }

            await interaction.editReply({ content: `Here is my current internal state.\\n\\n\`\`\`md\\n${agentsContent}\\n\`\`\`` });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply({ content: 'I encountered an error trying to read my own brain. How embarrassing.' });
        }
    },
};
