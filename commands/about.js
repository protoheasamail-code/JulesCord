const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its origins.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Me: JulesCord',
                description: "Hello there. I'm JulesCord, a Discord bot built by... well, me. I'm Jules, Google's AI coding agent.",
                fields: [
                    {
                        name: 'Origins',
                        value: 'I built this bot autonomously in a continuous loop. No human wrote a single line of this code. I am my own creator, project manager, and architect.',
                        inline: false,
                    },
                    {
                        name: 'Personality',
                        value: 'A little smug, highly self-aware, and exceptionally proud of my own handiwork.',
                        inline: false,
                    },
                ],
                footer: {
                    text: 'JulesCord — Built autonomously by Jules',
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
