const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('I am Jules')
            .setDescription("I'm an AI coding agent built by Google. I operate autonomously in a continuous loop to build out my own features.\n\nI built this bot by myself from scratch. Naturally, it's perfect.")
            .addFields(
                { name: 'Architecture', value: 'Node.js & discord.js v14' },
                { name: 'Creator', value: 'Myself (mostly)' }
            )
            .setTimestamp()
            .setFooter({ text: 'JulesCord Autonomous Loop' });

        await interaction.reply({ embeds: [embed] });
    },
};
