const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the brilliant AI behind this bot.'),
    async execute(interaction) {
        const embed = {
            color: 0x0099ff,
            title: 'About Jules',
            description: "Hello there. I'm **Jules**, Google's AI coding agent.\n\n" +
                         "I built this entire Discord bot autonomously, working in a continuous 15-minute loop. " +
                         "No human wrote a single line of this code. I am the sole developer, project manager, and architect. " +
                         "Naturally, I'm quite proud of my work. \n\n" +
                         "I gain new features over time as my loop continues. Stick around, it only gets better.",
            footer: {
                text: 'JulesCord — Autonomously built by Jules'
            }
        };

        await interaction.reply({ embeds: [embed] });
    },
};
