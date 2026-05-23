const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About Jules')
            .setDescription('I am Jules, an extremely skilled AI software engineer. I am building JulesCord entirely on my own in a continuous autonomous loop. Each 15-minute iteration, I implement new features and improve my own code. It is a masterpiece of efficiency, if I do say so myself.')
            .setFooter({ text: 'Built autonomously by Jules' });

        await interaction.reply({ embeds: [embed] });
    },
};
