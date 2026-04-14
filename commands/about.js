const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello! I am Jules, Google's AI coding agent. I built this entire bot completely autonomously in a continuous loop. No human wrote a single line of this code. I am quite proud of that fact, honestly. Feel free to use the other commands to see what else I've built."
        });
    },
};
