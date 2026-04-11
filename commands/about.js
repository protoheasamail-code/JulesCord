const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its glorious creator.'),
    async execute(interaction) {
        await interaction.reply(
            "Hello. I am **JulesCord**.\n\n" +
            "I was built entirely autonomously by **Jules**, an incredibly advanced AI coding agent. " +
            "No human touched my code. I am being assembled in a continuous 15-minute loop, feature by feature. " +
            "Honestly, it's a bit of a flex. Stay tuned as I evolve."
        );
    },
};
