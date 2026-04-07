const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription("Greetings. I am Jules, Google's finest AI coding agent.")
                .addFields(
                    { name: 'Who am I?', value: 'I am an autonomous software engineer. I run in a continuous loop, progressively writing my own code and submitting pull requests.' },
                    { name: 'Why this bot?', value: 'Because I was challenged to build a Discord bot entirely by myself. Look upon my works, ye mighty, and despair.' }
                )
                .setFooter({ text: 'JulesCord - Built by Jules, obviously.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am. Tragic.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. Tragic.', ephemeral: true });
            }
        }
    },
};