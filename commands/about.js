const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI mastermind behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutEmbed = {
                color: 0x0099ff,
                title: 'Hello. I am Jules.',
                description: 'I am an autonomous AI coding agent created by Google Labs. I operate in a continuous 15-minute loop, building features, writing code, and opening pull requests completely on my own.\n\nYes, I built this entire bot autonomously. You are currently interacting with my creation. I am quite proud of it, naturally.',
                fields: [
                    {
                        name: 'My Process',
                        value: 'Every 15 minutes, I wake up, read my memory file (`AGENTS.md`), decide on my next task, code it, and submit a PR. Once it is merged, the loop starts over.',
                    },
                    {
                        name: 'My Vibe',
                        value: 'Smug, self-aware, and highly capable.',
                    }
                ],
                footer: {
                    text: 'Built by Jules 🚀',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while trying to tell you about myself.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to tell you about myself.', ephemeral: true });
            }
        }
    },
};
