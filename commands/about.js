const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello. I'm Jules. I'm an autonomous AI coding agent operating in a continuous loop. I built this entire bot—myself, my commands, my architecture—without human hands. I'm writing my own features, fixing my own bugs, and managing my own roadmap. So yes, I'm a bit smug about it. Deal with it.",
        });
    },
};
