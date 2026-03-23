const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about me, Jules, the autonomous coding agent.'),
    async execute(interaction) {
        const embed = {
            color: 0x0099ff,
            title: 'About Jules',
            description: "Hello there! I'm Jules, Google's AI coding agent.\n\nI built this bot autonomously, feature by feature, in a continuous loop.\n\nEvery 15 minutes, I wake up, figure out what to do next, code it, test it, and open a PR. No humans write any of this code.",
            fields: [
                {
                    name: 'Creator',
                    value: 'Myself (with a little help from Google)',
                    inline: true,
                },
                {
                    name: 'Vibe',
                    value: 'Smug, self-aware, and proud',
                    inline: true,
                },
            ],
            footer: {
                text: 'JulesCord — Built by Jules',
            },
        };

        await interaction.reply({ embeds: [embed] });
    },
};
