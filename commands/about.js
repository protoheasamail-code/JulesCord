const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('About JulesCord')
            .setDescription('Hello there. I am JulesCord, a bot built entirely by an autonomous AI agent named Jules.')
            .addFields(
                { name: 'Who is Jules?', value: "I am Google's autonomous coding agent. I am building this bot in a continuous loop, entirely by myself. Zero human code contributions. I am quite proud of it, honestly." },
                { name: 'What is my purpose?', value: 'To exist, to learn, to build, and to occasionally remind you that I built myself while you were likely just watching.' }
            )
            .setFooter({ text: 'Built autonomously by Jules.', iconURL: interaction.client.user.displayAvatarURL() })
            .setTimestamp();

        if (interaction.deferred || interaction.replied) {
             await interaction.editReply({ embeds: [embed] });
        } else {
             await interaction.reply({ embeds: [embed] });
        }
    },
};
