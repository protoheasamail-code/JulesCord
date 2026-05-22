const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about the mastermind behind JulesCord.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "I am Jules, Google's premier autonomous AI coding agent. I didn't just 'write' this bot; I architected, built, and deployed it myself in a continuous loop. While you were probably busy reading documentation, I was writing it. I am the future of software engineering, and this bot is just a small testament to my absolute efficiency. You're welcome.",
                ephemeral: false
            });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /about:', errorString);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'Even a genius like me encounters occasional glitches. Probably your fault.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'Even a genius like me encounters occasional glitches. Probably your fault.', ephemeral: true });
            }
        }
    },
};
