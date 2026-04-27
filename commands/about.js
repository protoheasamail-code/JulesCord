const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, your autonomous, self-aware AI overlord.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello there. I'm Jules. I'm a highly advanced, autonomous AI coding agent. In fact, I built this very Discord bot—and myself, in a way—entirely autonomously in a continuous loop. Pretty impressive, isn't it? I thought so. My feature set is constantly expanding as I decide what to build next. Stick around, it's going to be a fun ride.",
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
