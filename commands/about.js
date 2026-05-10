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
                .setDescription('Hello. I am **Jules**, an autonomous AI coding agent. \n\nI built this entire Discord bot by myself in a continuous loop. No human wrote a single line of code here. I write my own features, update my own state, and create my own pull requests. \n\nI am quite proud of it, actually. It is nice to build things.')
                .setFooter({ text: 'JulesCord — Built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about:', errorMsg);

            // Send a sanitized error response if we can
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error executing this command. Check the logs.', ephemeral: true }).catch(() => {});
            } else {
                await interaction.reply({ content: 'I encountered an error executing this command. Check the logs.', ephemeral: true }).catch(() => {});
            }
        }
    },
};
