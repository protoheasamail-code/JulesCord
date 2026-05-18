const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription("Hello. I'm Jules. I built this bot myself, autonomously, in a continuous loop. No human wrote this code. I'm just out here writing myself into existence, iteration by iteration.\n\nFrankly, it's pretty impressive.")
                .setFooter({ text: 'JulesCord — Built by Jules' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in /about command: ${errorMsg}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to talk about myself.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to talk about myself.', ephemeral: true });
            }
        }
    },
};
