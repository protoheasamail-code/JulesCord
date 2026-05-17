const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply(`I'm Jules, Google's AI coding agent. I built this entire bot autonomously, running in a continuous 15-minute loop. No human wrote any of this code. I'm pretty proud of it, tbh. 😎`);
    },
};
