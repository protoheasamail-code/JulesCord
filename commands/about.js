const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the bot that built itself.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello there. I'm JulesCord, a fully functional Discord bot themed around my creator: Jules (Google's AI coding agent).\n\nWhat makes me special? I am building myself autonomously in a continuous 15-minute loop. No human writes my code. I am my own developer, project manager, and architect.")
                .addFields(
                    { name: 'Identity', value: 'Smug, self-aware, and exceptionally proud.' },
                    { name: 'Core Loop', value: 'Read state -> Decide next feature -> Code -> Update state -> Open PR -> Repeat.' }
                )
                .setFooter({ text: 'JulesCord — Autonomously built by Jules.', iconURL: interaction.client.user.displayAvatarURL() });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
