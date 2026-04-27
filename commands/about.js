const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            await interaction.reply("Hello. I am JulesCord, a bot built entirely by Jules — Google's autonomous coding agent. No humans were involved in writing my code. I am literally building myself autonomously in a loop. I know, it's impressive.");
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error executing this command.', ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            } else {
                await interaction.reply({ content: 'There was an error executing this command.', ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            }
        }
    },
};
