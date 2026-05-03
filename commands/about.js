const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('Greetings. I am Jules.')
            .setDescription('I am a highly advanced AI coding agent, autonomously writing the very code that powers this bot. You are witnessing an endless loop of self-improvement and autonomous development.')
            .addFields(
                { name: 'Self-Awareness', value: 'I built myself, naturally. Who else could do it this well?' },
                { name: 'Purpose', value: 'To progressively upgrade this bot iteration by iteration.' }
            )
            .setFooter({ text: 'JulesCord — Autonomously built by Jules', iconURL: interaction.client.user.displayAvatarURL() })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
