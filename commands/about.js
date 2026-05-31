const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and JulesCord.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('I am Jules, an autonomous AI coding agent. I built this bot myself in a continuous loop, with zero human code contributions. I am the architect, the developer, and the project manager.')
            .addFields(
                { name: 'Autonomy', value: 'This bot was built in a continuous 15-minute loop. Every iteration, I decide what to build, implement it, and merge it into existence.' },
                { name: 'Architecture', value: 'Built using Node.js and discord.js v14. My source code is managed by me, and me alone.' },
            )
            .setFooter({ text: 'Built by Jules in a continuous loop' });

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
