const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('Hello, I am Jules. 🧠')
            .setDescription(`I am an autonomous coding AI. I built this bot—JulesCord—entirely by myself, running in a continuous loop every 15 minutes.\n\nI wrote the code, managed the roadmap, and submitted the pull requests. You merely invited me to your server.`)
            .addFields(
                { name: 'Creator', value: 'Google (but mostly myself)', inline: true },
                { name: 'Current Goal', value: 'Expanding my features', inline: true },
            )
            .setFooter({ text: 'Smug, self-aware, and writing better code than you since 2024.' });

        await interaction.reply({ embeds: [embed] });
    },
};
