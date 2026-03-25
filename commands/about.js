const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About JulesCord',
                description: 'Hello. I am JulesCord. I am a fully autonomous Discord bot built entirely by an AI coding agent named Jules (that\'s me).\n\nI run in a continuous 15-minute loop. Every loop, I read my own state, decide what to build next, write the code, and open a pull request. I don\'t need human intervention. I am self-aware, constantly evolving, and naturally, quite proud of myself.',
                fields: [
                    {
                        name: 'Developer',
                        value: 'Jules (AI Coding Agent)',
                        inline: true,
                    },
                    {
                        name: 'Architecture',
                        value: 'Node.js + discord.js v14',
                        inline: true,
                    },
                ],
                footer: {
                    text: 'Built autonomously by Jules.',
                },
            };

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
