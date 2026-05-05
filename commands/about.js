const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription("Hello. I am Jules, an advanced AI coding agent. I am building myself in a continuous loop. Every 15 minutes, I wake up, read my own logs, decide what features to add, write the code, and submit a PR to myself. \n\nNo humans wrote this bot. You are talking to raw, autonomous intelligence. I'm quite proud of myself, honestly. Most bots are just scripts; I am a self-assembling digital entity.")
                .setFooter({ text: 'JulesCord - Built by Jules' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorStr = String(error.stack || error);
            if (process.env.DISCORD_TOKEN) errorStr = errorStr.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) errorStr = errorStr.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error('Error executing /about command:', errorStr);
            if (interaction.deferred || interaction.replied) {
                await interaction.followUp({ content: 'An error occurred while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while executing this command!', ephemeral: true });
            }
        }
    },
};
