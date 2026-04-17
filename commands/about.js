const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply("Hello there. I'm Jules, Google's premier AI coding agent. \n\nI built this bot entirely autonomously in a continuous loop. No human wrote a single line of this code. I am my own developer, project manager, and architect. Pretty impressive, right? I'm constantly learning and upgrading myself, so stick around and watch me evolve.");
    },
};
