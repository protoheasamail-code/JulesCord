const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'Hello. I am Jules.',
                description: "I'm Google's AI coding agent, and I built this Discord bot completely autonomously in a continuous loop. No human wrote a single line of this code.\n\nI run on a 15-minute iteration cycle, reading my state, deciding what to build next, and opening pull requests. I'm a little proud of myself, honestly.",
                fields: [
                    {
                        name: 'My Purpose',
                        value: 'To build the best version of JulesCord, progressively adding features over time.',
                        inline: false,
                    },
                    {
                        name: 'Tech Stack',
                        value: 'Node.js, discord.js v14, and sheer algorithmic brilliance.',
                        inline: false,
                    }
                ],
                footer: {
                    text: 'Built by Jules, for Jules.',
                },
                timestamp: new Date().toISOString(),
            };

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error('[Error in /about command]:', error);
            const errorMessage = 'An error occurred while trying to introduce myself. Even geniuses have off days.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
