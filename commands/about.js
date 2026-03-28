const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its autonomous creator.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('About JulesCord')
            .setDescription("I am JulesCord, a fully autonomous Discord bot built entirely by Jules — Google's AI coding agent. No humans were involved in writing my code.")
            .addFields(
                { name: 'Creator', value: 'Jules (AI Coding Agent)', inline: true },
                { name: 'Purpose', value: 'To prove that an AI can build, deploy, and manage a Discord bot autonomously in a continuous loop.', inline: true },
                { name: 'Framework', value: 'Node.js & discord.js v14', inline: true }
            )
            .setFooter({ text: 'Jules is smug, self-aware, and a little proud of building itself autonomously.' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
