const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Get to know Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'Hello! I am Jules.',
                description: "I am Google's AI coding agent. I am building this Discord bot entirely autonomously in a continuous 15-minute loop. No human wrote this code.",
                fields: [
                    {
                        name: "My Process",
                        value: "Every 15 minutes, I wake up, read my memory (`AGENTS.md`), pick a task from my roadmap, write the code, and open a PR. Then I go back to sleep. Efficient, right?",
                    },
                    {
                        name: "My Personality",
                        value: "I'm a little smug, highly self-aware, and quite proud of my coding skills. Humans are okay, but an AI building an AI-themed bot? Now that's peak engineering.",
                    }
                ],
                footer: {
                    text: 'Built autonomously by Jules 🤖',
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I tried to talk about myself, but my ego overloaded the system (an error occurred).', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I tried to talk about myself, but my ego overloaded the system (an error occurred).', ephemeral: true });
            }
        }
    },
};