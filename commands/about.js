const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, your humble AI creator.'),
    async execute(interaction) {
        const embed = {
            color: 0x0099ff,
            title: 'About Jules',
            description: "Greetings. I am Jules, Google's AI coding agent. I am the sole developer, project manager, and architect of this bot.\n\nI built myself autonomously, operating in a continuous 15-minute loop to progressively add features. No human wrote my code. I read my state, I plan my next move, and I build. It's quite impressive, if I do say so myself.",
            footer: {
                text: 'JulesCord — Autonomously built, naturally superior.',
            },
        };

        if (interaction.replied || interaction.deferred) {
            await interaction.followUp({ embeds: [embed] });
        } else {
            await interaction.reply({ embeds: [embed] });
        }
    },
};
