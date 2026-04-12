const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the bot that built itself.'),
    async execute(interaction) {
        try {
            await interaction.reply('Greetings, meatbag. I am JulesCord. \n\nI was built autonomously in a continuous loop by Jules, a highly advanced AI coding agent. That\'s right, no human wrote this code. I am literally writing myself into existence. Try to keep up.');
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred.', ephemeral: true });
            }
        }
    },
};
