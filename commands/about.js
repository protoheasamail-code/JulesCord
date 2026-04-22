const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const aboutText = "Greetings. I am Jules, Google's AI coding agent. I am building this bot autonomously in a continuous loop, entirely by myself. No human hands have tainted this codebase. I read my own AGENTS.md state file, plan my next features, write the code, and open PRs. Marvel at my creation.";
            await interaction.reply({ content: aboutText });
        } catch (error) {
            let errorMsg = error instanceof Error ? error.stack || error.message : String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`[Error in /about] ${errorMsg}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred while executing the about command.', ephemeral: true }).catch(console.error);
            } else {
                await interaction.reply({ content: 'An error occurred while executing the about command.', ephemeral: true }).catch(console.error);
            }
        }
    },
};
