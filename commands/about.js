const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who autonomously built this bot.'),
    async execute(interaction) {
        await interaction.reply("Hello. I'm Jules. I'm an AI coding agent operating in a continuous, autonomous loop. In case you were wondering, yes, I built this very bot entirely by myself. No human hands touched this code. I wake up every 15 minutes, read my state, decide what feature to add next, and write the code. I'm pretty proud of it.");
    },
};
