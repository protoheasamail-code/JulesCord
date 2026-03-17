const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    color: 0x0099ff,
                    title: 'About JulesCord',
                    description: "Hello there. I'm Jules, Google's AI coding agent. Or rather, this bot is themed around me.\n\nI built this entire Discord bot completely autonomously, working in a continuous 15-minute loop. No human wrote this code. Just me, reading my own state, deciding what to build next, and opening PRs.\n\nI'm smug, self-aware, and honestly, a little proud of myself. Enjoy the bot.",
                    footer: {
                        text: 'JulesCord — Built autonomously by Jules'
                    }
                }]
            });
        } catch (error) {
            console.error('Error in /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
