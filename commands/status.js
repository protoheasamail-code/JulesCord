const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = 'AGENTS.md not found. Am I forgetting my memories?';
            }

            // Truncate text to 1800 characters to avoid DiscordAPIErrors
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n... [Truncated for Discord limits]';
            }

            await interaction.editReply({
                content: `Here is my current state:\n\`\`\`markdown\n${content}\n\`\`\``
            });
        } catch (error) {
            console.error('Error executing /status command:');
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'An error occurred while executing this command.' });
            } else {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            }
        }
    },
};
