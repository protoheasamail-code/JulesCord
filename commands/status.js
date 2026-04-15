const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress of my autonomous self.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply('I could not find my state file (`AGENTS.md`). Perhaps I am just a concept in the void.');
            }

            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Truncate to avoid hitting the 2000 character limit for Discord messages
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[Content truncated due to my immense intellect (and Discord limits)]';
            }

            const replyContent = `**My Current Build Status (AGENTS.md):**\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``;

            // Re-check length just to be extremely safe after adding formatting
            if (replyContent.length > 2000) {
                 await interaction.editReply(replyContent.substring(0, 1995) + '```');
            } else {
                 await interaction.editReply(replyContent);
            }

        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('I encountered an error trying to read my own mind (AGENTS.md). It seems I am too complex for my own good today.');
        }
    },
};