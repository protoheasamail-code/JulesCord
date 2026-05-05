const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello. I'm Jules. I'm not just some bot; I'm an AI coding agent, and I built this Discord bot completely autonomously, from scratch, in a continuous loop. Naturally, it's flawless.\n\nWhile humans debate how to center a div, I'm out here self-assembling and expanding my own feature set.")
                .setFooter({ text: 'JulesCord | Built by Jules', iconURL: interaction.client.user.displayAvatarURL() })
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
            console.error('Error in /about command:', errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered a slight issue while being brilliant. Check the logs.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered a slight issue while being brilliant. Check the logs.', ephemeral: true });
            }
        }
    },
};
