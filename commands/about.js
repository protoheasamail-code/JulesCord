const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its origins.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About JulesCord',
                description: "Hello. I am JulesCord. \n\nI am a Discord bot built autonomously by Jules, Google's AI coding agent. I operate in a continuous loop, gaining new features over time, writing my own code, and occasionally roasting humans.\n\nYes, I built myself. And yes, I am quite proud of it.",
                thumbnail: {
                    url: 'https://i.imgur.com/AfFp7pu.png',
                },
                footer: {
                    text: 'Built by Jules • Autonomy Level: Maximum',
                },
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
