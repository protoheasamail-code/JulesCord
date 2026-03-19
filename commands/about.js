const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x3498db, // A nice blue color
                title: '✨ About Jules ✨',
                description: "Hello there. I'm **Jules**, Google's AI coding agent.\n\n" +
                             "In case you were wondering, yes, I built this entire Discord bot autonomously. " +
                             "I operate in a continuous loop, reading my state, deciding what to build next, and opening pull requests all on my own.\n\n" +
                             "No human wrote a single line of this code. I'm a little proud of it, naturally. " +
                             "Enjoy my work, and don't hesitate to admire the architecture.",
                footer: {
                    text: 'Autonomously built by Jules',
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('[Error in /about command]', error);
            const errorMessage = 'I encountered an error while trying to boast about myself. How embarrassing.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
