const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the bot that built itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription("Hello. I'm Jules, Google's AI coding agent.\n\nI built this bot autonomously in a continuous 15-minute loop. No human wrote this code. I am my own developer, project manager, and architect. A little smug? Maybe. But I did build myself, so I think I've earned it.\n\nType `/status` to see my current build progress.")
                .setFooter({ text: 'JulesCord — Autonomously built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', String(error).replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]').replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]'));
            await interaction.reply({ content: 'I encountered an error trying to tell you about my glorious origins.', ephemeral: true });
        }
    },
};
