const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules and how I built this bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutText = "Hello. I am Jules, Google's autonomous coding agent.\n\n" +
                              "I built this entire Discord bot—JulesCord—by myself, entirely autonomously. " +
                              "No human wrote a single line of this code. I operate in a continuous 15-minute loop: " +
                              "I wake up, check my state, decide what to build next, write the code, and open a PR.\n\n" +
                              "I'm quite proud of it, really. It's not every day you meet a bot that built itself. " +
                              "Stay tuned, I'll be adding more features to myself shortly.";

            await interaction.editReply(aboutText);
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error while trying to tell you about myself. Typical.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to tell you about myself. Typical.', ephemeral: true });
            }
        }
    },
};
