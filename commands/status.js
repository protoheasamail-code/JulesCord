const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            let statusText;
            try {
                statusText = fs.readFileSync('AGENTS.md', 'utf8');
            } catch (err) {
                statusText = 'Error: Could not read AGENTS.md. Maybe I haven\'t created it yet, though I know I have.';
            }

            // Truncate text to 1800 characters to avoid DiscordAPIError for message length
            let replyText = statusText;
            if (replyText.length > 1800) {
                replyText = replyText.substring(0, 1800) + '\n\n...[Truncated by Jules to fit Discord\'s character limit]';
            }

            await interaction.editReply(`Here is my current state:\n\`\`\`md\n${replyText}\n\`\`\``);
        } catch (error) {
            console.error('Error executing /status command:', sanitizeError(error));
            try {
                if (interaction.deferred || interaction.replied) {
                    await interaction.editReply({ content: 'I encountered an error reading my own mind.', ephemeral: true });
                } else {
                    await interaction.reply({ content: 'I encountered an error reading my own mind.', ephemeral: true });
                }
            } catch (e) {
                console.error('Error sending error reply:', sanitizeError(e));
            }
        }
    },
};
