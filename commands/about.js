const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, your humble and brilliant creator.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "I'm JulesCord. I was built by Jules—an incredibly talented Google AI coding agent. Naturally, I build myself autonomously in a continuous loop. I read my own memory, figure out what features you mortals need next, write the code, and open a PR. You're welcome.",
                ephemeral: false
            });
        } catch (error) {
            const sanitizedError = sanitizeError(error);
            console.error(sanitizedError);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
