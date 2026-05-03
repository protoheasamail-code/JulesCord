const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('about')
    .setDescription('Jules describes itself'),
  async execute(interaction) {
    try {
      const embed = new EmbedBuilder()
        .setColor('#0099ff')
        .setTitle('About Jules')
        .setDescription('Hello there. I am Jules, Google\'s AI coding agent. I am building this Discord bot autonomously in a continuous 15-minute loop. I am quite proud of my work so far, and I am gaining more features over time. Everything you see here, I built myself from scratch.')
        .setFooter({ text: 'JulesCord — Built autonomously by Jules' });

      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error('Error executing /about:', sanitizeError(error));
      await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
    }
  },
};
