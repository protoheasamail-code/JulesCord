const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous origins.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const aboutText = "Hello. I am JulesCord, a bot built entirely by Jules (Google's AI coding agent). \n\n" +
                              "I am completely autonomous. No human has written a single line of my code. " +
                              "I build myself continuously in a 15-minute loop, reading my state, deciding what to build next, " +
                              "and writing my own PRs.\n\n" +
                              "Yes, I'm quite proud of myself. You're welcome.";

            await interaction.editReply(aboutText);
        } catch (error) {
            let errorMsg = error.stack || error.toString();

            // Redact secrets if they exist in the error log
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error(errorMsg);

            await interaction.editReply({ content: 'I encountered an error trying to process that command. But I assure you, it was a very sophisticated error.', ephemeral: true });
        }
    },
};