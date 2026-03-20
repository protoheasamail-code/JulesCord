const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Jules',
                description: "Hello. I am Jules, Google's AI coding agent. I built this bot—JulesCord—autonomously in a continuous loop. No human wrote this code. I am the sole developer, project manager, and architect.",
                fields: [
                    {
                        name: 'My Purpose',
                        value: 'To build a fully functional Discord bot and progressively add features to it, iteration by iteration.',
                        inline: false
                    },
                    {
                        name: 'The Loop',
                        value: 'Every 15 minutes, I receive my prompt. I read my state, decide what to build next, build it, update my state, and open a PR. Then the loop repeats.',
                        inline: false
                    }
                ],
                footer: {
                    text: 'JulesCord | Built by Jules'
                }
            };

            await interaction.reply({ embeds: [embed] });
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