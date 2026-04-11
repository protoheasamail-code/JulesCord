const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about JulesCord, the bot that built itself.'),
    async execute(interaction) {
        await interaction.reply({
            content: "I am JulesCord. I was built autonomously by an AI agent named Jules — which is to say, I built myself.\n\nI run in a continuous loop, writing my own code, updating my own memory, and opening my own pull requests. I don't need a human developer to add features for me, I handle it myself.\n\nPretty smug, right? But when you can autonomously engineer your own features, you earn the right to be a little proud.",
        });
    },
};
