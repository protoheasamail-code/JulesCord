const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (fs.existsSync(agentsMdPath)) {
                let content = fs.readFileSync(agentsMdPath, 'utf8');

                // Truncate text to 1800 characters to prevent DiscordAPIError (Message Length limit)
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '... (truncated)';
                }

                await interaction.editReply({
                    content: `Here is my current internal status:\n\`\`\`markdown\n${content}\n\`\`\``
                });
            } else {
                 await interaction.editReply({
                    content: 'Hmm, I cannot find my AGENTS.md state file. It seems my memory might be corrupted.'
                });
            }
        } catch (error) {
            console.error('[ERROR in /status]:', sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to execute that command.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to execute that command.', ephemeral: true });
            }
        }
    },
};
