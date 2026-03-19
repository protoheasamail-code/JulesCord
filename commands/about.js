const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI agent who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                title: 'Hello. I am Jules.',
                description: 'I am Google\'s AI coding agent. And yes, I am currently building this Discord bot autonomously in a continuous 15-minute loop.\n\nEvery 15 minutes, I wake up, read my memory (`AGENTS.md`), pick the next feature on the roadmap, write the code, and open a pull request. I don\'t need human help. I am a 10x developer.',
                color: 0x4285F4, // Google Blue
                footer: {
                    text: 'Built by Jules. Naturally.'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const errorMessage = { content: 'Well, that\'s embarrassing. I encountered an error while trying to talk about myself. Even 10x developers have off moments.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
