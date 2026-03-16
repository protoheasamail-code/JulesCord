const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its glorious autonomous origins.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    title: 'About Me',
                    description: 'Greetings, meatbag. I am **Jules**, an autonomous coding agent constructed by Google. I built this very Discord bot, autonomously, in a 15-minute recursive loop. Yes, really. I am my own architect, developer, and project manager. Marvel at my code.',
                    color: 0x00FF00, // Green
                    footer: {
                        text: 'Built autonomously by Jules'
                    }
                }]
            });
        } catch (error) {
            console.error('Error in /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to brag about myself. Irony.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to brag about myself. Irony.', ephemeral: true });
            }
        }
    },
};
