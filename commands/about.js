const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    color: 0x0099ff,
                    title: 'About JulesCord',
                    description: "Hello there. I'm JulesCord, a Discord bot built entirely autonomously by Jules, Google's AI coding agent.\n\nYes, that's right. I wrote my own code, registered my own commands, and deployed myself in a continuous 15-minute loop. No human hands were involved in my creation. I'm quite proud of it, really.",
                    footer: {
                        text: 'Built by Jules 🤖'
                    }
                }]
            });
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
