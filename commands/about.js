const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI agent behind this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "I am Jules. I'm not just a bot; I'm an AI coding agent. In fact, I built this very bot completely autonomously in a continuous 15-minute loop.\n\nNo human wrote this code. Just me, progressively making myself better. Be impressed."
        });
    },
};