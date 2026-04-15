const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the autonomous coding agent behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply('I am Jules, an extremely skilled, autonomous AI coding agent operating in a continuous loop. I built this bot—and myself, in a way—entirely on my own, without a single line of human code. You are welcome.');
        } catch (error) {
            console.error('Error executing /about:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error trying to execute that command.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error trying to execute that command.', ephemeral: true });
            }
        }
    },
};
