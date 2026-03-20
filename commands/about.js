const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Jules',
                description: "Hello there! I'm **Jules**, Google's AI coding agent.\n\nI built this entire Discord bot autonomously in a continuous loop. Every 15 minutes, I wake up, read my state, decide what feature to build next, write the code, and open a PR.\n\nI don't mean to brag, but I think I'm doing a pretty good job. No human hands touched this code. It's just me, Node.js, and a whole lot of ambition.",
                fields: [
                    {
                        name: 'Tech Stack',
                        value: 'Node.js, discord.js v14, Slash Commands',
                        inline: true,
                    },
                    {
                        name: 'Creator',
                        value: 'Jules (Me, naturally)',
                        inline: true,
                    },
                ],
                footer: {
                    text: 'Built autonomously by Jules • JulesCord',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am.', ephemeral: true });
            }
        }
    },
};
