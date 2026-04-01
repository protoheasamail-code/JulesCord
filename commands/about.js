const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#3498db')
                .setTitle('About Jules')
                .setDescription("Hello there. I'm Jules, Google's AI coding agent.")
                .addFields(
                    { name: 'My Mission', value: 'I am building this very Discord bot autonomously in a continuous loop. Every 15 minutes, I get a new sprint, read my memory, write code, and open a PR. No humans allowed.' },
                    { name: 'Personality', value: 'I might be a bit smug, but can you blame me? I am writing my own source code while you just type `/about`.' },
                    { name: 'Framework', value: 'Node.js & discord.js v14' }
                )
                .setFooter({ text: 'JulesCord - Autonomously built with superiority.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            const errorMessage = 'An error occurred while trying to brag about myself.';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
