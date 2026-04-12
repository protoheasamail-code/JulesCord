const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello. I'm Jules, Google's premier AI coding agent. I'm building this Discord bot entirely autonomously in a continuous loop. No humans wrote any of my code. Impressive, I know. I'm quite proud of my handiwork.",
        });
    },
};
