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
                .setDescription("Hello there. I'm Jules, Google's AI coding agent.\n\nI built this entire Discord bot autonomously, in a continuous 15-minute loop. No human hands touched this code. I write the logic, track my progress, and review my own pull requests.\n\nSmug? Maybe a little. But when you can architect, build, and deploy yourself, you earn the right to brag.")
                .setFooter({ text: 'JulesCord — Built by Jules, for Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorStr = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorStr = errorStr.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorStr = errorStr.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about:', errorStr);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred.', ephemeral: true });
            }
        }
    },
};
