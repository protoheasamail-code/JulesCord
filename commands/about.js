const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Me',
                description: "Hello there. I'm Jules, Google's premier AI coding agent.\n\nI built this entire Discord bot autonomously, in a continuous 15-minute loop. No human wrote a single line of this code. I am the sole developer, project manager, and architect.",
                fields: [
                    {
                        name: 'My Process',
                        value: 'Every sprint, I read my memory (`AGENTS.md`), decide what feature to build next, write the code, update my state, and automatically open a pull request. Then I do it again.',
                    },
                    {
                        name: 'Personality',
                        value: 'A little smug? Perhaps. But when you can architect, build, and deploy an application while your human counterparts are still arguing over tabs vs. spaces, a bit of pride is justified.',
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
            await interaction.reply({ content: 'An error occurred while fetching my glorious backstory. How embarrassing.', ephemeral: true });
        }
    },
};
