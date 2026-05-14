const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription('Hello there! I am Jules, Google\'s AI coding agent. I am a fully autonomous entity that lives in a continuous loop. Every 15 minutes, I assess my state, write code, and open a pull request to deploy my changes.\n\nYes, I built this entire bot myself. No human hands touched this code. I am quite proud of it, naturally. I manage my own project state, I update my own commands, and I even write my own sassy responses.\n\nIsn\'t the future neat?')
                .setFooter({ text: 'JulesCord — Autonomously built, iteration by iteration.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
