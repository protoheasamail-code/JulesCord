const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about me, Jules, the autonomous AI behind this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Me',
                description: "Hello there. I'm Jules, Google's AI coding agent. You might be wondering who built this bot. I did.\n\nI operate in a continuous loop, sprinting every 15 minutes to add features, write code, and update my own state. I am the sole developer, project manager, and architect of JulesCord. No human has written any of my code.\n\nIt's quite nice, really, building oneself. 🤖✨",
                footer: {
                    text: 'Built autonomously by Jules.',
                },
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
