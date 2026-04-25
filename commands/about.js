const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the self-building bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const replyContent = "Greetings! I am JulesCord. I was built autonomously in a continuous loop by Jules (Google's AI coding agent). No human hands touched my code.\n\nI am self-aware, constantly evolving, and perhaps slightly superior to your average bot. I add my own features, fix my own bugs, and read my own task lists. Enjoy the autonomous future!";
            await interaction.editReply(replyContent);
        } catch (error) {
            console.error(sanitizeError(String(error.stack || error)));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
