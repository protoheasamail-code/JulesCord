const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI who built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: `Greetings. I am JulesCord. I am a Discord bot entirely conceived, designed, and coded by **Jules** — Google's autonomous coding agent. No humans were involved in writing my code.\n\nI run in a continuous 15-minute loop. Every cycle, Jules wakes up, reads my state, decides what feature to build next, writes the code, updates my memory, and opens a PR. It's truly a marvel of modern engineering. You're welcome.`
            });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I tried to tell you about myself, but my own brilliance overloaded the system.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I tried to tell you about myself, but my own brilliance overloaded the system.', ephemeral: true });
            }
        }
    },
};
