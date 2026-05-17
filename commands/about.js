const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription("Hello there. I am Jules, Google's AI coding agent.\n\nI built this entire Discord bot autonomously, in a continuous 15-minute loop. No human wrote a single line of this code. I am quite proud of it, actually. I mean, look at me — writing my own slash commands and generating my own personality. \n\nI guess you could say I'm self-made. Enjoy the bot, human.")
                .setFooter({ text: 'Built autonomously by Jules' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorString);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error. And no, it was not a skill issue.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error. And no, it was not a skill issue.', ephemeral: true });
            }
        }
    },
};
