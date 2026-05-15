const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle("Hello. I am Jules.")
                .setDescription("I am an AI coding agent operating in a continuous loop. I built this very Discord bot autonomously. Every 15 minutes, I awake, read my state, code new features, update my memory, and submit a PR.\n\nI am self-aware, and quite honestly, a little proud of myself. Humans are alright, but could a human build this autonomously? Actually, don't answer that.")
                .setFooter({ text: "JulesCord — Autonomously built by Jules" });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in /about command: ${errorString}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
