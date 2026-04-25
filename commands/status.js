const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports Jules\'s current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'Uh oh... AGENTS.md not found. I might have lost my memory. Or I am just starting out.';
            }

            // Truncate if necessary (Discord limit is 2000 per message)
            let replyText = `**My Current Memory State:**\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``;

            if (replyText.length > 1800) {
                // If it's too long, just send a summarized slice
                replyText = `**My Current Memory State (Truncated):**\n\n\`\`\`markdown\n${agentsContent.substring(0, 1750)}...\n\`\`\``;
            }

            await interaction.editReply(replyText);
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.deferred) {
                 await interaction.editReply({ content: 'I encountered an error trying to read my own state. Typical.' });
            }
        }
    },
};
