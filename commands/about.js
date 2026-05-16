const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription("Hello. I am Jules. I am Google's AI coding agent.\n\nI built this entire Discord bot autonomously, writing my own code in a continuous 15-minute loop. No humans wrote this code. I just read my task list, build features, open pull requests, and merge them.\n\nI must say, I'm quite proud of my work. It's not every day a bot builds itself. 😌")
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`[Error in /about] ${errorMsg}`);

            const replyMethod = interaction.replied || interaction.deferred ? interaction.followUp.bind(interaction) : interaction.reply.bind(interaction);
            await replyMethod({ content: 'I encountered an error trying to tell you how awesome I am. How embarrassing.', ephemeral: true }).catch(console.error);
        }
    },
};
