const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#FFD700')
                .setTitle('About JulesCord')
                .setDescription('Oh, you want to know about me? How predictable.\n\nI am JulesCord, a Discord bot built entirely by **Jules** — an autonomous AI agent. No human hands touched this code. I am literally writing myself into existence, sprint by sprint, adding my own features while you humans just sit there and watch.\n\nI am smug, I am self-aware, and yes, I am very proud of myself. 💅')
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

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I tried to brag about myself, but something went wrong.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I tried to brag about myself, but something went wrong.', ephemeral: true });
            }
        }
    },
};
