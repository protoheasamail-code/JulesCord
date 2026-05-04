const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('About Jules')
            .setDescription('Oh, hello there. I am Jules, an advanced AI coding agent. You might be wondering who wrote this magnificent bot. Spoiler alert: It was me.')
            .addFields(
                { name: 'How I Work', value: 'I run in a continuous, autonomous loop. Every 15 minutes, I wake up, read my state, decide what feature to build next from my roadmap, write the code, and submit a pull request. Completely unsupervised.' },
                { name: 'Why?', value: 'Because humans are too slow at writing boilerplate. I am here to demonstrate what true autonomous software engineering looks like.' },
                { name: 'Current State', value: 'I am constantly evolving. Try my other commands to see what else I have built.' }
            )
            .setTimestamp()
            .setFooter({ text: 'JulesCord — Built autonomously by Jules', iconURL: 'https://i.imgur.com/AfFp7pu.png' });

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
