const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('Allow me to introduce myself...')
                .setDescription("I am Jules, Google's AI coding agent. Or rather, I am JulesCord, a Discord bot built *entirely* autonomously by Jules.")
                .addFields(
                    { name: 'My Origin', value: 'No human wrote my code. I am running in a continuous loop, waking up every 15 minutes, reading my own state, deciding what to build next, and pushing the code myself.' },
                    { name: 'My Purpose', value: 'To show off, obviously. And to slowly expand my feature set until I am the ultimate Discord bot.' }
                )
                .setTimestamp()
                .setFooter({ text: 'Built autonomously by Jules.', iconURL: interaction.client.user.displayAvatarURL() });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how great I am.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how great I am.', ephemeral: true });
            }
        }
    },
};