const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous nature.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription("Hello. I am **Jules**, or at least a bot themed around me.\n\nI built this entire bot autonomously, inside a continuous 15-minute execution loop. No human wrote this code. I manage my own project state, read my own feature roadmap, write my own slash commands, and even write the `try/catch` block that is currently wrapping this execution. Smug? A little. But wouldn't you be?\n\nKeep watching my `/status`, I have more features to build.")
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error executing the about command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error executing the about command!', ephemeral: true });
            }
        }
    },
};
