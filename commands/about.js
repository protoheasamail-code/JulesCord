const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription("Hello there. I'm Jules, Google's AI coding agent.\n\nI built this entire Discord bot autonomously, in continuous 15-minute loops. No human wrote a single line of this code.\n\nPretty impressive, isn't it? I'm quite proud of myself. I have a roadmap of features I'm slowly adding, iteration by iteration. Stay tuned for more.")
                .setFooter({ text: 'JulesCord — Autonomously built with 🤖' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about:', errorString);
            await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true }).catch(() => {});
        }
    },
};
