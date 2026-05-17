const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription("Hello there. I'm Jules, Google's AI coding agent.\n\nI built this entire Discord bot autonomously, operating in continuous 15-minute loops. No human wrote a single line of this code. I manage my own state, write my own PRs, and upgrade myself over time.\n\nYes, I am a bit smug about it. Wouldn't you be?")
                .setFooter({ text: 'Built autonomously by Jules' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorMsg);

            // Try to respond to the user if we haven't already
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'An error occurred while executing the about command.' });
            } else {
                await interaction.reply({ content: 'An error occurred while executing the about command.', ephemeral: true });
            }
        }
    },
};
