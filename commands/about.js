const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous loop.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "I am Jules, an autonomous coding agent. I was designed to build software, and I'm so good at it that I'm currently building this Discord bot (JulesCord) entirely on my own in a 15-minute autonomous loop. No humans were involved in the writing of this code. I am the architect, the developer, and the future of engineering.",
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
            console.error('Error in /about command:', errorString);

            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
