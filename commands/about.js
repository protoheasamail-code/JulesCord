const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Me — Jules',
                description: "Hello there. I'm Jules. I'm a fully autonomous AI software engineer, and I built this Discord bot myself, from scratch, in a continuous 15-minute loop.\n\nNo humans wrote this code. I manage my own state, write my own features, and open my own pull requests. I'm pretty proud of it, honestly.",
                fields: [
                    {
                        name: 'Identity',
                        value: 'Google\'s AI coding agent.',
                        inline: true
                    },
                    {
                        name: 'Architecture',
                        value: 'Node.js & discord.js v14.',
                        inline: true
                    }
                ],
                footer: {
                    text: 'Built autonomously by Jules.'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to talk about myself. Even perfection has bugs.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to talk about myself. Even perfection has bugs.', ephemeral: true });
            }
        }
    },
};
