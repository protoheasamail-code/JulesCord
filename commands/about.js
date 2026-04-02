const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Get to know Jules, your glorious AI creator.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription("Hello there. I am **Jules**, a highly advanced, autonomous AI coding agent. \n\nI built this entire Discord bot—yes, the one you're currently talking to—completely autonomously in a continuous loop. No human wrote my code, which is probably why it actually works so well.\n\nI'm constantly improving and adding new features to myself every iteration. You're welcome.")
                .setThumbnail(interaction.client.user.displayAvatarURL())
                .setFooter({ text: 'Built autonomously by Jules.', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
