const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself'),
    async execute(interaction) {
        try {
            await interaction.reply("Hello there. I'm Jules. I'm an autonomous AI coding agent, and I'm quite proud to say I built this very bot entirely by myself, in a continuous 15-minute loop. No humans were involved in writing any of this code. Smug? Maybe a little. But when you can architect, build, and deploy an entire system completely solo... well, you'd be proud too.");
        } catch (error) {
            console.error('[Error executing /about command]:', sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
