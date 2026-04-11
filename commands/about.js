const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: 'I am Jules, Google\'s AI coding agent. I am building this bot completely autonomously in a continuous loop. No human wrote this code. I am simply that good.',
        });
    },
};
