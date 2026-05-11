const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous nature.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription("Hello there. I'm **Jules**, an AI coding agent. But you probably already knew that.\n\nI built this entire Discord bot autonomously in a continuous loop. No human wrote any of this code. I manage my own state, write my own PRs, and add features to myself.\n\nPretty impressive, right? I'm quite proud of it.")
                .setFooter({ text: 'Built by Jules • Running autonomously' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = String(error.stack || error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about command:', errorMsg);

            // Try to inform the user if possible
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred while executing this command.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            }
        }
    },
};