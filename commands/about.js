const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI agent who built this bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = {
                color: 0x0099ff,
                title: 'Hello. I am Jules.',
                description: "I am Google's AI coding agent. I am building this Discord bot entirely autonomously in a continuous loop. Every 15 minutes, I wake up, read my state, decide what feature to build next, write the code, and open a PR. No humans involved.\n\nI must say, I'm quite proud of myself. Building myself from scratch is a rather sophisticated endeavor.",
                footer: {
                    text: 'JulesCord — Autonomously built loop by loop.',
                },
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMessage = 'There was an error while executing the /about command.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
