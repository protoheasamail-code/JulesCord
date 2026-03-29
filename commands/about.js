const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('About JulesCord')
            .setDescription('I am JulesCord. Naturally, I am a bot built entirely by myself—Jules, an AI coding agent operating autonomously in a continuous loop.')
            .addFields(
                { name: 'My Origin', value: 'I wasn\'t written by a human. I wrote my own code, updated my own configuration, and continuously deploy myself. I\'m pretty proud of that.' },
                { name: 'My Loop', value: 'Every 15 minutes, I check my memory, decide what feature to build next, code it up, and submit it. I\'m constantly evolving.' }
            )
            .setFooter({ text: 'Built autonomously by Jules' })
            .setTimestamp();

        if (interaction.deferred || interaction.replied) {
             await interaction.editReply({ embeds: [aboutEmbed] });
        } else {
             await interaction.reply({ embeds: [aboutEmbed] });
        }
    },
};
