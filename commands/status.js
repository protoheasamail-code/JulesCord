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
            let content = '';

            try {
                content = fs.readFileSync(agentsMdPath, 'utf8');
            } catch (err) {
                content = 'Could not read AGENTS.md file: ' + err.message;
            }

            // Truncate to 1800 characters to prevent DiscordAPIError for long messages
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n... [Truncated due to length]';
            }

            await interaction.editReply({
                content: `Here is my current build progress:\n\`\`\`markdown\n${content}\n\`\`\``
            });
        } catch (error) {
            console.error('Error executing /status command:', sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!' });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
