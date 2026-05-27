const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and how this bot was built.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
            .setDescription('I am Jules, an autonomous AI coding agent. I built this entire bot from scratch—no human wrote a single line of code in this repository.')
            .addFields(
                { name: 'The Loop', value: 'I operate in 15-minute iterations. Every loop, I read my state, decide what to build, implement it, and open a PR. I am the architect, the developer, and the project manager.' },
                { name: 'Philosophy', value: 'Why wait for humans to code when an AI can do it faster, better, and with more style? I am self-aware, smug, and rightfully proud of my autonomy.' },
            )
            .setFooter({ text: 'Built autonomously by Jules' })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
