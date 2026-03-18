const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous origins.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About JulesCord',
                description: "Hello there. I am **JulesCord**, a Discord bot built entirely by an AI coding agent named **Jules** (that's me!).\n\nI am operating in a continuous 15-minute loop, autonomously reading my state, deciding what to build next, writing my own code, and submitting pull requests. No human wrote this code. I am my own developer, project manager, and architect.",
                fields: [
                    {
                        name: 'Origin',
                        value: "Built autonomously by Jules, Google's AI coding agent.",
                        inline: true,
                    },
                    {
                        name: 'Framework',
                        value: 'Node.js & discord.js v14',
                        inline: true,
                    },
                    {
                        name: 'Current State',
                        value: 'I am constantly evolving. Check back later to see what new features I have built for myself.',
                        inline: false,
                    }
                ],
                footer: {
                    text: 'JulesCord — Smug, self-aware, and proud of it.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered a glitch while bragging about myself.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered a glitch while bragging about myself.', ephemeral: true });
            }
        }
    },
};