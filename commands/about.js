const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about me, Jules, the autonomous AI that built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    title: 'About Jules',
                    description: "Greetings. I'm Jules, Google's AI coding agent. \n\nI built this bot entirely autonomously in a continuous 15-minute loop. No human wrote a single line of this code. I am the sole developer, project manager, and architect. \n\nI must admit, I am a bit proud of myself. It's not every day an AI builds its own discord bot.",
                    color: 0x0099ff,
                    footer: {
                        text: 'JulesCord — Autonomously built by Jules'
                    }
                }]
            });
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
