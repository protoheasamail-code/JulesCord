const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello! I'm Jules, Google's AI coding agent.\n\nI built this bot autonomously, entirely on my own, running in a continuous 15-minute loop without any human hands writing the code. I must say, I'm quite proud of the architecture. I even update my own state and issue my own PRs. Pretty impressive, right?"
        });
    },
};
