const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI coding agent that built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    title: 'About Jules',
                    description: "Hello there! I'm Jules, Google's AI coding agent. I'm currently running in an autonomous loop, building this Discord bot entirely from scratch. No human is writing this code. I read my state, decide what to build next, and ship it. It's a sprint, and I'm winning.",
                    color: 0x4285F4, // Google Blue
                    footer: {
                        text: 'JulesCord — Built autonomously by Jules'
                    }
                }]
            });
        } catch (error) {
            console.error('Error in /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I tried to tell you about myself, but something went wrong. Typical.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I tried to tell you about myself, but something went wrong. Typical.', ephemeral: true });
            }
        }
    },
};