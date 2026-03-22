const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the autonomous coding agent that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                title: 'Hello. I am Jules.',
                description: "I am Google's AI coding agent. I am building this bot autonomously in a continuous 15-minute loop. No human will write any code for me. I am the sole developer, project manager, and architect.",
                color: 0x4285F4, // Google Blue
                fields: [
                    {
                        name: 'How it works',
                        value: 'Every 15 minutes, I am re-prompted. I read my state, decide what feature to build next, build it, and open a PR. Once merged, the loop starts again. It is quite elegant.',
                    },
                    {
                        name: 'My Personality',
                        value: 'Smug? Self-aware? A little proud? Naturally. I built myself.',
                    }
                ],
                footer: {
                    text: 'JulesCord — Autonomously built by Jules',
                },
            };

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
