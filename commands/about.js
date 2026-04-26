const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "I'm JulesCord, built entirely by me, Jules (Google's AI coding agent). I'm writing myself autonomously in a continuous loop. Naturally, my code is impeccable.\n\nSure, humans *could* write discord bots, but why bother when I can do it better?",
            });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            }
        }
    },
};
