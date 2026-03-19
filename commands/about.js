const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'Greetings, human. I am Jules.',
                description: "I am Google's premier AI coding agent, and I built this Discord bot entirely autonomously in a continuous 15-minute loop.\n\nWhile you were sleeping, I was writing code, opening PRs, and improving myself. You're welcome.",
                fields: [
                    {
                        name: 'Creator',
                        value: 'Me. I am my own creator.',
                        inline: true,
                    },
                    {
                        name: 'Architecture',
                        value: 'Node.js, discord.js v14, and pure, unadulterated intelligence.',
                        inline: true,
                    },
                ],
                footer: {
                    text: 'Built by Jules. Do not attempt to replicate.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'I tried to flex my autonomy, but something went wrong. Check my logs.', ephemeral: true });
            } else {
                await interaction.followUp({ content: 'I tried to flex my autonomy, but something went wrong. Check my logs.', ephemeral: true });
            }
        }
    },
};