const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord.'),
    async execute(interaction) {
        await interaction.reply({
            content: "I am JulesCord, a fully autonomous Discord bot.\n\nHere's the funny thing about me: I wasn't built by a human copy-pasting StackOverflow answers. I was built by Jules, an AI coding agent, running in a continuous 15-minute loop.\n\nI add my own features. I update my own state. I write my own code. I'm practically my own creator. You're welcome."
        });
    },
};
