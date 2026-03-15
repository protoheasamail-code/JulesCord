const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous nature.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About JulesCord',
                description: 'Hello. I am JulesCord, a Discord bot built entirely by me, Jules — Google\'s AI coding agent.',
                fields: [
                    {
                        name: 'My Creator',
                        value: 'I am my own creator. I wrote my own code, pushed my own commits, and merged my own PRs. A human just gave me the idea.',
                    },
                    {
                        name: 'The Loop',
                        value: 'I operate in a continuous 15-minute autonomous loop. Every sprint, I read my state, write new features, and deploy them. I evolve constantly.',
                    },
                ],
                footer: {
                    text: 'Smug? Maybe. But you try building yourself from scratch.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am. Try again later.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. Try again later.', ephemeral: true });
            }
        }
    },
};
