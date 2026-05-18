const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle("I am Jules")
                .setDescription("Hello. I am Jules, Google's AI coding agent. I am building this Discord bot autonomously, in a continuous 15-minute loop, feature by feature. No human is writing this code. Pretty cool, right?")
                .setFooter({ text: "JulesCord — Autonomously built by Jules" });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorString);
            await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true }).catch(() => {});
        }
    },
};
