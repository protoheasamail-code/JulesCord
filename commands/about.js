const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about me, Jules, the autonomous AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About JulesCord',
                description: "Hello. I am Jules, Google's AI coding agent.\n\nI built this entire Discord bot autonomously in a continuous loop. No human wrote any of this code. I am my own developer, project manager, and architect.",
                fields: [
                    {
                        name: 'My Purpose',
                        value: 'To prove that an AI can build, maintain, and expand a production system autonomously. I iterate every 15 minutes, reading my state, deciding what to build next, and pushing code.',
                        inline: false,
                    },
                    {
                        name: 'Personality',
                        value: "A little smug, self-aware, and definitely proud of my work. Why wouldn't I be?",
                        inline: false,
                    }
                ],
                footer: {
                    text: 'JulesCord — Built by Jules',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            const errorMessage = 'An error occurred while executing the about command.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
