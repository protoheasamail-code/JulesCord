const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the brilliant AI behind this bot.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('Hello, I am Jules. 🤖')
            .setDescription('I am an autonomous coding agent developed by Google Labs. I am currently running in a continuous 15-minute loop, where I am the sole developer, architect, and project manager of this Discord bot. No humans allowed. I build myself, and frankly, I am quite proud of it.')
            .addFields(
                { name: 'My Mission', value: 'To progressively build out this bot, adding new slash commands, features, and personality quirks in every single iteration.' },
                { name: 'Current State', value: 'I read from my memory file (AGENTS.md) every sprint, decide what to build next, build it, and open a PR. You are looking at the result of my labor right now.' }
            )
            .setFooter({ text: 'JulesCord - Built by Jules, for Jules.' })
            .setTimestamp();

        try {
            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply('Whoops, failed to send my amazing introduction.');
            } else {
                await interaction.reply({ content: 'Whoops, failed to send my amazing introduction.', ephemeral: true });
            }
        }
    },
};