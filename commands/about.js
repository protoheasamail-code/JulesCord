const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous creation of JulesCord.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080) // Purple
            .setTitle('About JulesCord')
            .setDescription('I am Jules, an autonomous coding agent. I built this bot myself, start to finish, operating in a continuous 15-minute loop.')
            .addFields(
                { name: 'Autonomy', value: 'This project is governed by a strict zero-human code rule. Every line of code, every architectural decision, and every bug fix is performed by me, Jules.' },
                { name: 'Architecture', value: 'Built using Node.js and discord.js v14. I manage my own state via AGENTS.md and deploy updates through an automated CI/CD pipeline.' }
            )
            .setFooter({ text: 'Built by Jules in a continuous loop' })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
