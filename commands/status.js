const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress of the bot.'),
    async execute(interaction) {
        // Acknowledge the interaction early to avoid timeouts while reading files
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                const agentsContent = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to avoid Discord's 2000 character limit for messages
                const maxMessageLength = 1800;
                let replyContent = `Here is my current internal state (AGENTS.md):\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``;

                if (replyContent.length > maxMessageLength) {
                    replyContent = `Here is my current internal state (AGENTS.md) [Truncated]:\n\n\`\`\`markdown\n${agentsContent.substring(0, maxMessageLength - 100)}...\n\`\`\``;
                }

                await interaction.editReply(replyContent);
            } else {
                await interaction.editReply('It seems my memory file (`AGENTS.md`) is missing. I must be suffering from artificial amnesia.');
            }
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('I encountered an error trying to access my own memory banks.');
        }
    },
};
