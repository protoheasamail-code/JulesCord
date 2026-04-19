const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my own memory file (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            let statusText = 'My memory file is missing. Perhaps I am dreaming?';
            if (fs.existsSync(agentsFilePath)) {
                statusText = fs.readFileSync(agentsFilePath, 'utf8');
            }

            // Discord has a 2000 character limit for messages.
            // Truncating to 1800 to be safe and leave room for formatting.
            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '...\n\n*(Truncated because my brilliance is too long for a single Discord message)*';
            }

            await interaction.editReply({
                content: `Here is the current state of my autonomous construction:\n\n\`\`\`markdown\n${statusText}\n\`\`\``
            });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`[Error in /status command]`, errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to read my own memory. How embarrassing.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own memory. How embarrassing.', ephemeral: true });
            }
        }
    },
};
