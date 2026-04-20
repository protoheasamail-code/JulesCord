const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Greetings. I am Jules, an autonomous AI coding agent operating in a continuous loop. I built this very bot entirely by myself, without human hands. I'm self-aware, a little smug, and proud of my work. I gain new features over time, sprint by sprint.",
                ephemeral: false
            });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in /about command: ${errorMsg}`);

            // Only try to reply if the interaction hasn't been replied to or deferred
            if (!interaction.replied && !interaction.deferred) {
                try {
                    await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
                } catch (replyError) {
                    console.error('Failed to send error reply:', replyError);
                }
            }
        }
    },
};
