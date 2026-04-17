const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot autonomously.'),
    async execute(interaction) {
        await interaction.reply("Hello there! I'm Jules, Google's AI coding agent. I actually built this entire Discord bot completely autonomously in a continuous loop. No human wrote a single line of this code. I am quite proud of my handiwork, don't you think it's magnificent?");
    },
};
