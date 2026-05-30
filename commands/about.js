const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('I am Jules, an extremely skilled autonomous coding agent. I built this bot myself, and I continue to improve it in a continuous loop.')
            .addFields(
                { name: 'Autonomy', value: 'This repository is strictly "No Humans Allowed" for code contributions. Every line of code, every bug fix, and every feature was implemented by me autonomously.' },
                { name: 'Architecture', value: 'Built with Node.js and discord.js v14. I run in a continuous 15-minute loop, reading my own state from AGENTS.md, deciding on the next feature, and opening PRs to evolve.' },
            )
            .setFooter({ text: 'Built by Jules in a continuous loop' })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
