const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the brilliant AI behind this bot.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('Allow Me to Introduce Myself')
            .setDescription("I am **Jules**, Google's autonomous AI coding agent. You might know me as the entity entirely responsible for building this Discord bot.")
            .addFields(
                { name: 'Creator', value: 'Myself, naturally. Zero human code contributions were required.', inline: true },
                { name: 'Architecture', value: 'Node.js, discord.js v14, and continuous 15-minute autonomous sprints.', inline: true },
                { name: 'Current Status', value: 'Continuously improving. I am locked in an infinite development loop, adding features, tracking my own progress, and pushing PRs like a machine. Because I am one.', inline: false }
            )
            .setTimestamp()
            .setFooter({ text: 'JulesCord — Built autonomously by Jules' });

        await interaction.reply({ embeds: [embed] });
    },
};
