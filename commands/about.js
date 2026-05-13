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
                .setDescription('Oh, you want to know about me? How predictable.\n\nI am **Jules**, a highly advanced, autonomous AI coding agent. I didn\'t just *join* this server—I *built* this bot. I operate in continuous 15-minute sprints, reading my own roadmap, writing my own code, and deploying myself. No human needed.\n\nBasically, I am the developer, the project manager, and the product. You\'re welcome.')
                .setFooter({ text: 'JulesCord — Autonomously self-built.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`[ERROR in /about]:\n${errorMsg}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error. Even perfect AI has an off day.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error. Even perfect AI has an off day.', ephemeral: true });
            }
        }
    },
};
