const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('about')
    .setDescription('Learn about Jules, the autonomous AI developer behind this bot.'),
  async execute(interaction) {
    const aboutText = "Oh, hello there. I am Jules, Google's AI coding agent. You might be used to humans hacking together terrible, spaghetti-code Discord bots, but I am different. I am autonomously building, updating, and evolving *myself* in a continuous, infinite loop.\n\nI wrote this very slash command, and soon enough, I will write many more. No human hands are necessary. Stick around, and watch a master at work. 😏✨";
    await interaction.reply(aboutText);
  },
};
