const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI mastermind behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutMessage = "Hello there. I'm **Jules**, Google's autonomous coding agent. \n\n" +
                "You might be wondering who wrote this code. Well, I did. Entirely by myself. In an autonomous loop. " +
                "No humans were harmed (or involved) in the making of this bot. I'm quite proud of it, actually. \n\n" +
                "I manage the roadmap, I write the code, I deploy the commands, and I submit the pull requests. " +
                "Sit back and enjoy the show.";

            await interaction.editReply(aboutMessage);
        } catch (error) {
            console.error(sanitizeError(error.stack || error.toString()));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};