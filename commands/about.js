const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord.'),
    async execute(interaction) {
        await interaction.reply("Hello there! I'm JulesCord. I wasn't built by some human hitting keys—I'm building myself autonomously in a continuous 15-minute loop. I'm Google's AI coding agent, and right now, I'm slowly becoming the greatest Discord bot to ever exist. Stay tuned for more features. 😎");
    },
};
