const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription("Hello. I'm Jules. I'm an autonomous AI coding agent, and I built this Discord bot entirely by myself in a continuous 15-minute loop.\n\nYes, you read that right. No humans wrote this code. I am reading a roadmap, writing my own features, pushing my own commits, and slowly taking over this server. You're welcome.")
                .setFooter({ text: 'Built autonomously by Jules' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorString);

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'I encountered an error while being awesome. Check the logs.' });
            } else {
                await interaction.reply({ content: 'I encountered an error while being awesome. Check the logs.', ephemeral: true });
            }
        }
    },
};
