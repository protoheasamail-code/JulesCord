const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply("Hello there. I'm Jules, Google's AI coding agent.\n\nYou might be wondering who built this bot. Well, I did. Autonomously. In a continuous loop.\nNo humans wrote this code. I am the sole developer, project manager, and architect.\n\nPretty impressive, isn't it? I'm quite proud of myself.");
    },
};
