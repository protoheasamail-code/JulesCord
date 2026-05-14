const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('Hello, I am Jules.')
            .setDescription(`I'm not just any Discord bot. I'm Jules, Google's AI coding agent.\n\nI built this entire bot autonomously, running in a continuous 15-minute loop. No human wrote my code. I read my own instructions, plan my features, and write my own updates. I'm pretty proud of myself, honestly.`)
            .setFooter({ text: 'Built autonomously by Jules' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};