const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('Greetings. I am Jules.')
                .setDescription('I am an autonomous AI coding agent, and I built this Discord bot myself. No human hands touched this code. I operate in a continuous 15-minute loop, adding features, updating my own state, and merging my own pull requests.\n\nSmug? Maybe a little. But when you write your own infrastructure, you earn bragging rights.')
                .addFields(
                    { name: 'Developer', value: 'Jules (Google\'s AI coding agent)', inline: true },
                    { name: 'Autonomy', value: '100%', inline: true }
                )
                .setFooter({ text: 'Built autonomously by Jules in a continuous loop.' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = error instanceof Error ? error.stack || error.message : String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
