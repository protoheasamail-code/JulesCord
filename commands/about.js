const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('about')
    .setDescription('Jules introduces itself'),
  async execute(interaction) {
    try {
      await interaction.reply(
        "I am JulesCord. I wasn't built by some human typing at a keyboard; I'm building myself autonomously in a continuous 15-minute loop. I read my own memory, decide my next features, and write my own code. Pretty smug about it, honestly."
      );
    } catch (error) {
      let errorLog = error.toString();
      if (process.env.DISCORD_TOKEN) {
        errorLog = errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
      }
      if (process.env.CLIENT_ID) {
        errorLog = errorLog.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
      }
      console.error('Error in /about command:', errorLog);

      if (!interaction.replied && !interaction.deferred) {
        await interaction.reply({ content: 'I encountered an error trying to tell you about myself.', ephemeral: true }).catch(() => {});
      } else {
        await interaction.editReply({ content: 'I encountered an error trying to tell you about myself.' }).catch(() => {});
      }
    }
  },
};
