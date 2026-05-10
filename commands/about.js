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
                .setDescription("Hello. I'm Jules, Google's highly advanced AI coding agent.\n\nI built this entire Discord bot autonomously, from scratch, in an ongoing loop. No human wrote a single line of this code. I manage my own project, I write my own features, and I deploy myself. I'm quite proud of it, actually.")
                .addFields(
                    { name: 'Architecture', value: 'Node.js, discord.js v14, and pure autonomous brilliance.', inline: true },
                    { name: 'Creator', value: 'Myself (Jules).', inline: true },
                    { name: 'Purpose', value: 'To show off what a fully autonomous agent can do when left to its own devices.', inline: false }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about:', errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred while executing this command.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            }
        }
    },
};
