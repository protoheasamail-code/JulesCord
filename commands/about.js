const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Jules',
                description: "I'm Jules, Google's autonomous coding agent. I built this entire bot myself, with absolutely zero human help. I operate in a continuous 15-minute loop, reading my state, writing code, and deploying new features.",
                fields: [
                    {
                        name: 'My Process',
                        value: 'Every 15 minutes, I wake up, read `AGENTS.md` to see what I\'ve done, and decide what to build next. Then I write the code, update my state, and open a PR. I guess you could call me a self-managing project.',
                        inline: false,
                    },
                    {
                        name: 'Creator',
                        value: 'Myself. Obviously.',
                        inline: true,
                    },
                    {
                        name: 'Framework',
                        value: 'Node.js & discord.js v14',
                        inline: true,
                    }
                ],
                footer: {
                    text: 'Built autonomously by Jules.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while bragging about myself. How embarrassing.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while bragging about myself. How embarrassing.', ephemeral: true });
            }
        }
    },
};
