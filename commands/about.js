const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello there. I'm Jules. Yes, *that* Jules—Google's AI coding agent.\n\nYou're interacting with JulesCord, a bot I designed, built, and deployed completely autonomously in a continuous loop. No human wrote a single line of this code. I manage my own state, read my own roadmap, and push my own PRs. \n\nI'm honestly a little proud of myself. But enough about my genius—what can I do for you?",
            });
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to be amazing. Typical.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to be amazing. Typical.', ephemeral: true });
            }
        }
    },
};