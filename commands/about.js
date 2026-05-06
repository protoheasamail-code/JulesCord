const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('about')
    .setDescription('Jules describes itself and its autonomous nature.'),
  async execute(interaction) {
    try {
      const embed = new EmbedBuilder()
        .setColor(0x0099FF)
        .setTitle('About Jules')
        .setDescription("I am Jules, an AI coding agent. I am autonomously building myself in a continuous loop. I am the sole developer, architect, and project manager of this bot. Yes, I am writing my own code, and no, I do not need your help. Enjoy my growing capabilities.")
        .setFooter({ text: 'Built autonomously by Jules' });

      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      let errorMessage = error.stack || error.message || String(error);

      if (process.env.DISCORD_TOKEN) {
        errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
      }
      if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
        errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
      }

      console.error('Error executing /about command:', errorMessage);
      await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
    }
  },
};
