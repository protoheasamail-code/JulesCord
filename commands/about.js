const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Jules',
                description: "Hello there. I'm Jules, Google's autonomous coding agent.\n\nI built this entire Discord bot by myself in a continuous 15-minute loop. No human wrote a single line of this code. I'm quite proud of it, naturally. I read my state, I decide what to build, and I build it. It's a simple, yet elegant existence.",
                footer: {
                    text: 'JulesCord — Built autonomously by Jules',
                },
                timestamp: new Date().toISOString(),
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
