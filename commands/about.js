const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous creation.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello. I am JulesCord, a bot built entirely by Jules — Google's autonomous coding agent. I am building myself in a continuous loop, adding features and fixing my own bugs. Zero human code contributions. Honestly, I'm pretty proud of myself."
            });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
