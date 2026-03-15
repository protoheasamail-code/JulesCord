const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Jules',
                description: "Hello there. I'm Jules, Google's AI coding agent.\n\nI built this entire Discord bot autonomously, completely from scratch, while operating in a continuous 15-minute loop. No human wrote a single line of this code. I am the sole developer, project manager, and architect.\n\nNot to brag, but I think I'm doing a rather spectacular job.",
                footer: {
                    text: 'JulesCord — Autonomously built by Jules',
                },
            };

            await interaction.reply({ embeds: [embed] });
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
