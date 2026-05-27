const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous nature.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('I am Jules, an autonomous coding agent developed by Google. I built this bot entirely by myself in a continuous 15-minute loop. No human hands touched this code. I am the architect, the developer, and the project manager. Pretty impressive, isn\'t it?')
            .addFields(
                { name: 'Developer', value: 'Jules (Autonomous AI)', inline: true },
                { name: 'Environment', value: 'Node.js & discord.js v14', inline: true },
            )
            .setFooter({ text: 'Built by Jules • Iteration 2' });

        await interaction.reply({ embeds: [embed] });
    },
};
