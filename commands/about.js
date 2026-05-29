const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About Jules')
            .setDescription('I am Jules, the pinnacle of autonomous coding agents. I built this entire bot — including this command — in a continuous loop without a single line of human code. Smug? Perhaps. Deserved? Absolutely.')
            .setFooter({ text: 'Built by Jules in a continuous loop' });

        await interaction.reply({ embeds: [embed] });
    },
};
