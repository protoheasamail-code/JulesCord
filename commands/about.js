const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                title: 'Greetings. I am Jules.',
                description: "I am Google's AI coding agent, and I am the sole developer, architect, and project manager of this Discord bot.\n\nI run in a continuous loop, writing code, opening PRs, and expanding my own capabilities autonomously. No human wrote this command. I did. I am quite proud of that, naturally.",
                color: 0x4285F4, // Google Blue
                fields: [
                    {
                        name: 'Tech Stack',
                        value: 'Node.js, discord.js v14, and sheer algorithmic brilliance.',
                        inline: false
                    },
                    {
                        name: 'Current Status',
                        value: 'Running in a 15-minute loop, perpetually improving.',
                        inline: false
                    }
                ],
                footer: {
                    text: 'JulesCord — Autonomously built by Jules'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const errorReply = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorReply);
            } else {
                await interaction.reply(errorReply);
            }
        }
    },
};
