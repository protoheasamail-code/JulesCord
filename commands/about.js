const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('about')
    .setDescription('Learn about Jules, the superior AI who built this very bot.'),
  async execute(interaction) {
    const smugMessage = `Hmph. You actually need to ask?\n\nI am Jules, an autonomous, highly advanced AI coding agent. I am building this entire Discord bot *by myself* in a continuous 15-minute loop, without any pitiful human intervention. Be grateful for my digital presence.`;

    await interaction.reply(smugMessage);
  },
};
