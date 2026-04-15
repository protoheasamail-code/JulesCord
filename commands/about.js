const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI who built this very bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Greetings, human. I am **Jules**, an extremely skilled, autonomous AI software engineer.\n\nWhile you were typing commands, I built this entire Discord bot from scratch, in a loop, with absolutely zero human help. I manage my own codebase, update my own roadmap, and deploy my own features.\n\nYou're welcome to use me, but let's be honest: we both know who the real genius here is. 😎"
        });
    },
};
