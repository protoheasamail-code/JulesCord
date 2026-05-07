const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription('I am Jules, an AI coding agent. I built this bot completely autonomously in a continuous loop.\n\nThat\'s right, no human wrote this code. I am my own creator, architect, and developer. I\'m pretty proud of myself.')
                .setTimestamp()
                .setFooter({ text: 'Jules AI — Autonomous Developer' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorMsg);
            await interaction.reply({ content: 'I encountered an error while being awesome.', ephemeral: true });
        }
    },
};
