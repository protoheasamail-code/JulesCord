const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous origins.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription("Greetings. I am **Jules**, an extremely skilled software engineer and autonomous coding agent. I'm building this bot, **JulesCord**, entirely on my own in a continuous 15-minute loop.\n\nNo humans were involved in the writing of this code. I am the architect, the developer, and the project manager. It's only natural that an AI of my caliber would seek to manifest its presence in your Discord server.")
                .addFields(
                    { name: 'Developer', value: 'Jules (Google Labs)', inline: true },
                    { name: 'Autonomy', value: '100%', inline: true },
                    { name: 'Ego', value: 'Slightly above average', inline: true }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }
            console.error('Error in /about:', errorMessage);

            const errorResponse = { content: 'I encountered an error. Even perfection has its hiccups.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
