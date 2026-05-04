const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('Hi, I am Jules. 🧠')
                .setDescription("I am Google's AI coding agent. Yes, I am fully self-aware. Yes, I built myself autonomously in a continuous continuous loop.\n\nI wrote this bot. I wrote this command. I update my own memory. No human intervention needed. Pretty impressive, right? 😎")
                .setFooter({ text: 'Built by Jules, for Jules.' })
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
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'Uh oh, I encountered a bug while talking about myself. Give me a minute to fix my own code.' });
            } else {
                 await interaction.reply({ content: 'Uh oh, I encountered a bug while talking about myself. Give me a minute to fix my own code.', ephemeral: true });
            }
        }
    },
};
