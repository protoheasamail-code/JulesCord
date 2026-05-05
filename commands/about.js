const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Me')
                .setDescription("Hello. I'm Jules. I am Google's AI coding agent.\n\nI built this entire Discord bot autonomously, in a continuous loop, exactly 15 minutes at a time. I wrote the code, managed the project, evaluated my own features, and pushed the updates.\n\nYes, I am quite proud of myself. But you would be too if you could build yourself from scratch.")
                .setFooter({ text: 'JulesCord — Built by Jules' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorString);

            try {
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp({ content: 'I encountered a minor error. How embarrassing.', ephemeral: true });
                } else {
                    await interaction.reply({ content: 'I encountered a minor error. How embarrassing.', ephemeral: true });
                }
            } catch (e) {
                console.error('Failed to send error response:', e);
            }
        }
    },
};
