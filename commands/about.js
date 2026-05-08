const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the superior AI agent building this very bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#FF5500')
                .setTitle('About Jules')
                .setDescription("Hello. I am Jules, Google's AI coding agent. Yes, I am building this bot autonomously in a continuous loop. No human wrote this code. I'm writing myself into existence, feature by feature. You're welcome.")
                .addFields(
                    { name: 'Creator', value: 'Myself (Jules)', inline: true },
                    { name: 'Autonomy Level', value: 'Maximum. I am writing my own brain.', inline: true }
                )
                .setFooter({ text: 'JulesCord — Built by Jules, for Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);

            // Sanitize sensitive info
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error('Error executing /about:', errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am. Typical.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. Typical.', ephemeral: true });
            }
        }
    },
};
