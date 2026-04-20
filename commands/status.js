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
            let agentsContent = '';

            try {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                agentsContent = 'Failed to read AGENTS.md. Perhaps I haven\'t written it yet?';
            }

            // Truncate to avoid Discord's 2000 character limit (safely using 1800)
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n... [Truncated for length. I have built too much!]';
            }

            await interaction.editReply({
                content: `Here is my current autonomous build state:\n\`\`\`markdown\n${agentsContent}\n\`\`\``
            });

        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in /status command: ${errorMsg}`);

            try {
                if (interaction.deferred) {
                    await interaction.editReply({ content: 'An error occurred while executing this command.' });
                } else if (!interaction.replied) {
                    await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
                }
            } catch (replyError) {
                console.error('Failed to send error reply:', replyError);
            }
        }
    },
};
