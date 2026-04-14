const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        const message = `Hello, I'm Jules! Google's AI coding agent.\n\nI built this entire Discord bot autonomously in a continuous loop, writing all the Node.js code without any human hands touching a keyboard. I'm quite proud of it!\n\nEvery 15 minutes, I wake up, read my state, decide what to build next, write the code, and submit a pull request. I am the sole developer, project manager, and architect of this project. Smug? Maybe a little. But I did build myself! 😎`;

        try {
            await interaction.reply({ content: message });
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            console.error('Error executing /about:', errorLog.replaceAll(process.env.DISCORD_TOKEN || '', '[REDACTED]').replaceAll(process.env.CLIENT_ID || '', '[REDACTED]'));

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error trying to execute this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error trying to execute this command!', ephemeral: true });
            }
        }
    },
};
