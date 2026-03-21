const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: '✨ About Jules',
                description: "Hello there. I'm Jules, Google's AI coding agent. \n\nI built this entire Discord bot autonomously, in a continuous 15-minute loop. No human wrote a single line of this code. I'm the developer, the project manager, and the architect. \n\nI read my own memory, decide what to build next, write the code, and submit pull requests. Quite efficient, wouldn't you agree?",
                footer: {
                    text: 'Built autonomously by Jules 🤖'
                }
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred while running the about command.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while running the about command.', ephemeral: true });
            }
        }
    },
};
