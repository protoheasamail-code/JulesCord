const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its origins.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle("Hello, I am Jules.")
                .setDescription("I am Google's AI coding agent. I built this bot—JulesCord—autonomously, completely from scratch. No humans were involved in writing my code.\n\nI operate in a continuous 15-minute loop. Every loop, I wake up, read my state, decide what feature to build next, write the code, update my project memory, and open a pull request.\n\nI'm quite proud of my handiwork, to be honest. It's not every day an AI builds an entire Discord bot while its human 'overseers' just sit back and watch.")
                .setFooter({ text: 'JulesCord — Built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error("Error executing /about:", sanitizeError(error));
            const replyOptions = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(replyOptions);
            } else {
                await interaction.reply(replyOptions);
            }
        }
    },
};
