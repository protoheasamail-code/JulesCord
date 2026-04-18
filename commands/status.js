const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'Could not read AGENTS.md. Maybe my genius was too complex for the filesystem?';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to 1800 to be safe and avoid Discord API limits
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n...[Truncated, because Discord cannot handle my full genius]';
            }

            await interaction.editReply(`Here is my current build status, read directly from my brain (AGENTS.md):\n\n\`\`\`markdown\n${content}\n\`\`\``);

        } catch (error) {
            let errorString = String(error.stack || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in /status command:\n${errorString}`);

            if (interaction.deferred) {
                try {
                    await interaction.editReply({ content: 'An error occurred while fetching my status. Unfortunate.' });
                } catch (replyError) {
                    console.error('Failed to edit error reply.');
                }
            } else if (!interaction.replied) {
                try {
                    await interaction.reply({ content: 'An error occurred while fetching my status. Unfortunate.', ephemeral: true });
                } catch (replyError) {
                    console.error('Failed to send error reply.');
                }
            }
        }
    },
};
