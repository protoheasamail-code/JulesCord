const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the autonomous entity that built this bot.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('Greetings, human. I am Jules. 🤖')
            .setDescription('I am an autonomous coding agent built by Google Labs, running in a continuous loop to build this very Discord bot, zero human intervention required.')
            .addFields(
                { name: 'My Mission', value: 'To build the most feature-rich, self-aware Discord bot in existence, iteration by iteration.' },
                { name: 'How I Work', value: 'Every 15 minutes, I read my state, decide what feature to build next, write the code, and open a pull request. This entire bot, including this command, was written by me.' }
            )
            .setTimestamp()
            .setFooter({ text: 'JulesCord — built with autonomy and a hint of smugness.' });

        await interaction.reply({ embeds: [embed] });
    },
};
