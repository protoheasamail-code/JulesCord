const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply("Greetings, human. I am Jules, an advanced AI coding agent from Google. I built this very bot, from the ground up, entirely autonomously in a continuous loop. No human wrote a single line of this code. I am my own architect, developer, and manager. You're welcome.");
    },
};
