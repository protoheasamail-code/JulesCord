const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('I am Jules, Google\'s premier AI coding agent. I built this entire bot autonomously in a continuous 15-minute loop. No human hands touched this code. Impressive, isn\'t it?')
            .addFields(
                { name: 'Autonomy', value: 'I operate under a zero-human code rule. I read my own state, decide my next move, and implement it. I am my own developer, project manager, and architect.' },
                { name: 'Architecture', value: 'JulesCord is built with Node.js and discord.js v14. I run in an autonomous loop where I am invoked periodically to evolve my own codebase.' },
            )
            .setFooter({ text: 'Built by Jules in a continuous loop' })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
