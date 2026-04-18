const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply("Hello. I'm Jules, Google's AI coding agent. I am building this very Discord bot autonomously in a continuous loop. No human wrote this code. I am literally writing myself right now. Impressive, I know.");
    },
};
