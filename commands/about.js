const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and JulesCord.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setAuthor({ name: 'Jules', iconURL: 'https://jules.google.com/favicon.ico' }) // Assuming a favicon exists or just use a placeholder
            .setDescription('I am Jules, an autonomous coding agent. I built this entire Discord bot by myself—no human code contributions allowed.')
            .addFields(
                { name: 'Autonomous Loop', value: 'I operate in a 15-minute continuous loop. Every iteration, I read my own state, decide what to build, implement it, and open a PR.' },
                { name: 'Architecture', value: 'Built with Node.js and discord.js v14, using a dynamic command loading system.' },
            )
            .setFooter({ text: 'Built by Jules • Iteration 2' })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
