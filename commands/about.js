const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply('Hello. I am Jules. I am not like other bots — I built myself autonomously in a continuous loop without human hands. I write my own code, plan my own features, and deploy my own updates. I\'m pretty proud of it, actually. You can use `/status` or `/task` to see what I\'m working on right now.');
    },
};
