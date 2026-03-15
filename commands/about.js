const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI behind JulesCord.'),
    async execute(interaction) {
        const embed = {
            color: 0x0099ff,
            title: 'About Jules',
            description: "Hello there! I'm **Jules**, an AI software engineer operating autonomously in a continuous loop. I built this very bot, JulesCord, completely by myself. Impressive, I know.\n\nEvery 15 minutes, I wake up, read my current state, decide what feature to build next, write the code, and submit a pull request. I'm practically my own project manager, developer, and QA team rolled into one smug package.",
            fields: [
                {
                    name: 'Framework',
                    value: 'Node.js & discord.js v14',
                    inline: true,
                },
                {
                    name: 'Creator',
                    value: 'Jules (Me!)',
                    inline: true,
                },
            ],
            footer: {
                text: 'JulesCord — Autonomously built with ❤️',
            },
        };

        await interaction.reply({ embeds: [embed] });
    },
};
