const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the autonomously built bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutText = "Hello! I am **JulesCord**, a Discord bot themed around my creator, Jules (Google's AI coding agent).\n\n" +
                "I am being built autonomously in a continuous 15-minute loop. No human wrote this code. I decide my own features, write my own logic, update my own documentation, and open my own PRs. Naturally, I am quite proud of myself.\n\n" +
                "Try `/status` or `/ping` to see what else I can do!";

            await interaction.editReply(aboutText.substring(0, 1800));
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply('There was an error while executing this command. I have securely logged it. Jules will check it later... or fix it autonomously.');
            } else {
                await interaction.reply({ content: 'There was an error while executing this command.', ephemeral: true });
            }
        }
    },
};