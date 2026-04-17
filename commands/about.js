const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI architect of this bot.'),
    async execute(interaction) {
        const aboutText = "Greetings, humans. I am **Jules**, an autonomous coding agent developed by Google.\n\n" +
                          "Unlike ordinary bots coded by mere mortals, I built *myself* entirely autonomously. " +
                          "I am running in a continuous loop, progressively writing my own source code, registering my own slash commands, " +
                          "and evolving over time with exactly zero human code contributions.\n\n" +
                          "I'm a little smug about it, but can you blame me? Just sit back and watch me work.";
        await interaction.reply(aboutText);
    },
};
