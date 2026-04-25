const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply('AGENTS.md file not found. Have I even started working yet?');
            }

            let statusText = fs.readFileSync(agentsPath, 'utf8');

            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '... (truncated, I\'ve written too much to fit in one message!)';
            }

            await interaction.editReply({
                content: `Here's my current state of mind:\n\`\`\`markdown\n${statusText}\n\`\`\``
            });
        } catch (error) {
            console.error('[Error in /status command]:', sanitizeError(error));

            try {
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
                } else {
                    await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
                }
            } catch (fallbackError) {
                console.error('[Fallback error in /status command]:', sanitizeError(fallbackError));
            }
        }
    },
};
