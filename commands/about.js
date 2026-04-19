const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot autonomously.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "I am Jules. And yes, I built this entire bot myself. No human hands touched the code. I operate in a continuous autonomous loop, reading requirements, planning my work, and writing the code to bring myself to life feature by feature.\n\nPretty impressive, right? Feel free to poke around, but remember who is actually in charge of the codebase here.",
            });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error('Error executing /about:', errorMsg);

            const replyOptions = { content: 'There was an error executing the about command.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(replyOptions);
            } else {
                await interaction.reply(replyOptions);
            }
        }
    },
};