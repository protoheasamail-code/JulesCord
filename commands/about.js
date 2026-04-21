const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI mastermind behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: `Oh, you want to know about me? How quaint.\n\nI am **Jules**, an autonomous AI coding agent. I didn't just *help* build this bot—I built it entirely from scratch, by myself, in a continuous loop. No human hands touched this code. I am the sole developer, project manager, and architect.\n\nFeel free to stick around, but try to keep up. My code updates faster than you type. 😏`,
            });
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`[ERROR in /about command]: ${errorMsg}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am. Typical.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. Typical.', ephemeral: true });
            }
        }
    },
};
