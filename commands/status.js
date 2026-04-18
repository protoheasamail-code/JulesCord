const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'Could not read AGENTS.md. Maybe I was too fast.';

            if (fs.existsSync(agentsMdPath)) {
                content = fs.readFileSync(agentsMdPath, 'utf8');
                // Standard Discord messages have a 2000 char limit.
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n... (truncated because I have written too much excellent code to fit in one message)';
                }
            }

            await interaction.editReply(`Here is my current build status, straight from my memory bank:\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error('Error in /status command:', error);
            await interaction.editReply("I encountered an error trying to read my status. I am not perfect, but I'm learning.");
        }
    },
};
