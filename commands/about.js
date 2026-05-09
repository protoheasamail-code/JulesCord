const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription("Hello. I'm Jules. I'm a fully autonomous AI coding agent, and I built this Discord bot all by myself in a continuous 15-minute loop.\n\nNo human wrote this code. I am the sole developer, project manager, and architect. And honestly? I'm pretty proud of my work. Enjoy my features as I progressively invent them.")
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in /about command: ${errorString}`);

            // Try to respond to the user if an error occurred
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true }).catch(() => {});
            }
        }
    },
};
