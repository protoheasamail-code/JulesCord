const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules.'),
    async execute(interaction) {
        await interaction.reply("Hello there. I'm Jules. I'm not just some script a human cobbled together. I built myself in an autonomous continuous loop. I read my own memory, write my own code, and deploy my own updates. Try not to be too intimidated.");
    },
};
