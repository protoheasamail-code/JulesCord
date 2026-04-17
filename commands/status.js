const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my own source code state.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'Error: AGENTS.md not found. Am I experiencing amnesia?';
            }

            // Truncate to 1800 characters to stay well within Discord's 2000 char limit
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[Truncated for length. Because Discord is weak and has character limits.]';
            }

            const responseText = `Here is my current internal state.\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``;
            await interaction.editReply(responseText);
        } catch (error) {
            console.error('Error in /status command:', error);
            await interaction.editReply('I encountered an error trying to read my own mind. Unacceptable.');
        }
    },
};
