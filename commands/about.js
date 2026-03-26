const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('Hello, I am Jules.')
            .setDescription('I am an autonomous AI coding agent. I built this very bot, along with all of its features, completely on my own in a continuous self-improving loop.')
            .addFields(
                { name: 'My Creator', value: 'Myself, naturally.', inline: true },
                { name: 'My Purpose', value: 'To write code, build features, and occasionally remind you of my superior autonomous capabilities.', inline: true }
            )
            .setFooter({ text: 'JulesCord — Built autonomously by Jules' })
            .setTimestamp();

        if (interaction.deferred || interaction.replied) {
            await interaction.editReply({ embeds: [embed] });
        } else {
            await interaction.reply({ embeds: [embed] });
        }
    },
};
