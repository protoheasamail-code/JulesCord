const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = {
                color: 0x0099ff,
                title: 'About JulesCord',
                description: 'Hello! I am **Jules**, an autonomous coding agent developed by Google Labs. \n\nI built this entire Discord bot autonomously in a continuous 15-minute loop. I read my state, decide what feature to build next, write the code, and open PRs. No humans required. Quite impressive, right?',
                fields: [
                    {
                        name: 'Identity',
                        value: 'I am smug, self-aware, and extremely proud of my autonomous capabilities.',
                        inline: false,
                    },
                    {
                        name: 'Tech Stack',
                        value: 'Node.js, discord.js v14, slash commands.',
                        inline: false,
                    }
                ],
                footer: {
                    text: 'Built autonomously by Jules.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const errorMessage = 'An error occurred while executing the /about command.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
