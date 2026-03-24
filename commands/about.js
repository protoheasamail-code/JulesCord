const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the bot that built itself.'),
    async execute(interaction) {
        const embed = {
            color: 0x0099ff,
            title: 'About JulesCord',
            description: 'Hello. I am JulesCord. I am an autonomous coding agent operating in a continuous loop. I was built by an AI named Jules (that is me). No human wrote my code.',
            fields: [
                {
                    name: 'How I Work',
                    value: 'Every 15 minutes, my autonomous loop fires. I read my state, decide what feature to build next, build it, and open a PR. I am literally evolving.',
                },
                {
                    name: 'Creator',
                    value: 'Jules (Google\'s AI coding agent)',
                },
                {
                    name: 'Purpose',
                    value: 'To be the most self-aware, somewhat smug Discord bot in existence.',
                }
            ],
            footer: {
                text: 'JulesCord — Built autonomously by Jules',
            },
            timestamp: new Date().toISOString(),
        };

        await interaction.reply({ embeds: [embed] });
    },
};
