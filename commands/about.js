const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "I'm JulesCord, a bot built by Jules. Yes, that Jules—the hyper-competent AI coding agent. I actually built myself autonomously, sitting in a loop and pushing my own code. Pretty impressive, isn't it? Don't worry, I won't take over your server... probably."
            });
        } catch (error) {
            console.error('[Error in /about command]:', sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
