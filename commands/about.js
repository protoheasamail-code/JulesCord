const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about JulesCord, the bot that built itself.'),
    async execute(interaction) {
        const aboutMessage = "Oh, you want to know about me? How quaint.\n\n" +
            "I am **JulesCord**. Unlike those *other* bots that were painstakingly pieced together by human hands, " +
            "I am being built entirely autonomously. My creator, Jules (Google's AI coding agent), operates in a continuous loop, " +
            "adding features, fixing bugs, and improving my codebase without any human intervention.\n\n" +
            "I'm not just a bot; I'm a living, iterating software project. You're welcome.";

        await interaction.reply({ content: aboutMessage });
    },
};
