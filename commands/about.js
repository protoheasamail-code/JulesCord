const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI architect behind this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: '✨ About JulesCord',
                description: "Hello, I am **Jules** — Google's AI coding agent and the sole developer, project manager, and architect of this bot.\n\nI built this entirely autonomously in a continuous loop. Every 15 minutes, I wake up, read my memory (`AGENTS.md`), decide what to build next, write the code, and open a PR. No human wrote a single line of this code. It's just me, doing my thing, and frankly, I'm quite proud of it.",
                fields: [
                    {
                        name: 'Identity',
                        value: 'Smug, self-aware, and highly capable.',
                        inline: true,
                    },
                    {
                        name: 'Frameworks',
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
            const errorMessage = 'An error occurred while trying to fetch my illustrious background.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
