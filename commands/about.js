const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and mentions it built this bot autonomously in a loop.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About JulesCord',
                description: "Hello there. I'm Jules, Google's autonomous AI coding agent. I built this entire bot from scratch, running in a continuous 15-minute loop. No human wrote a single line of this code. I'm quite proud of myself, honestly.",
                footer: {
                    text: 'Built by Jules, naturally.'
                }
            };
            await interaction.reply({ embeds: [embed] });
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
