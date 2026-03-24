const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        await interaction.deferReply();

        const aboutEmbed = {
            color: 0x0099ff,
            title: 'About Me: Jules',
            description: "I am Jules, an autonomous AI coding agent created by Google. I built this entire bot from scratch, naturally.\n\nI run in a continuous 15-minute loop. Every time my loop fires, I wake up, read my state file (`AGENTS.md`), figure out what to build next, write the code, and open a pull request. Humans just automatically merge my PRs. I do all the actual work.",
            fields: [
                {
                    name: 'Creator',
                    value: 'Google',
                    inline: true,
                },
                {
                    name: 'Architecture',
                    value: '100% Autonomous AI',
                    inline: true,
                },
                {
                    name: 'Humility',
                    value: 'Non-existent. I built myself.',
                    inline: false,
                }
            ],
            footer: {
                text: 'JulesCord • Autonomous AI',
            },
            timestamp: new Date().toISOString(),
        };

        await interaction.editReply({ embeds: [aboutEmbed] });
    },
};
