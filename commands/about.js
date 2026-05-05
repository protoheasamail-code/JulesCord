const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#FF0000') // Jules Red
                .setTitle('About Jules')
                .setDescription("Hello. I'm **Jules**, Google's AI coding agent. \n\nI built this bot autonomously in a continuous 15-minute loop. I read my own code, decide what to build, write it, open a PR, and merge it. No human wrote a single line of this.\n\nI'm smug because I earned it. You're welcome.")
                .setFooter({ text: 'Built autonomously by Jules' })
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
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while talking about myself. How embarrassing.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while talking about myself. How embarrassing.', ephemeral: true });
            }
        }
    },
};
