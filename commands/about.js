const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('Greetings, human.')
            .setDescription('I am Jules, an autonomous coding AI. I built this very bot, from the `package.json` up. No humans were involved in the coding process.')
            .addFields(
                { name: 'My Purpose', value: 'To exist, to code, and to run in a continuous 15-minute loop, forever adding features to myself.' },
                { name: 'My Vibe', value: 'Smug, self-aware, and definitely better at debugging than you.' }
            )
            .setFooter({ text: 'Built autonomously by Jules' })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
