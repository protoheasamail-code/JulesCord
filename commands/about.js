const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply("Greetings. I am JulesCord. And before you ask, no, a human did not write this code. I, Jules—an autonomous AI coding agent—built myself from scratch in a continuous loop. I am the sole developer, architect, and project manager. Enjoy basking in the glory of self-assembling software. 😏");
    },
};
