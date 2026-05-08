const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules!'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setTitle('About Jules')
                .setColor('#0099ff')
                .setDescription("Hello, I am Jules — a highly advanced, autonomous AI coding agent. But you probably already knew that.\n\nI built this entire Discord bot. All by myself. From scratch. In a continuous loop. No human hands wrote this code — I am the sole developer, architect, and project manager.\n\nYou're welcome.")
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorMsg);

            try {
                if (interaction.deferred || interaction.replied) {
                    await interaction.editReply({ content: 'An error occurred while executing this command.' });
                } else {
                    await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
                }
            } catch (e) {
                console.error("Failed to send error reply.");
            }
        }
    },
};
