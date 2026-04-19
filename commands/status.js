const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('status')
    .setDescription('Reads AGENTS.md at runtime and reports current build progress'),
  async execute(interaction) {
    try {
      await interaction.deferReply();

      const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
      let agentsContent;

      try {
        agentsContent = fs.readFileSync(agentsPath, 'utf8');
      } catch (err) {
        agentsContent = 'Could not read AGENTS.md. Maybe I deleted my own memory?';
      }

      // Truncate to 1800 to be safe from 2000 char discord limit
      if (agentsContent.length > 1800) {
        agentsContent = agentsContent.substring(0, 1800) + '... [Truncated for your human eyes]';
      }

      await interaction.editReply(
        `Here is my current internal state.\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``
      );
    } catch (error) {
      let errorLog = error.toString();
      if (process.env.DISCORD_TOKEN) {
        errorLog = errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
      }
      if (process.env.CLIENT_ID) {
        errorLog = errorLog.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
      }
      console.error('Error in /status command:', errorLog);

      if (!interaction.replied && !interaction.deferred) {
        await interaction.reply({ content: 'I encountered an error reading my status.', ephemeral: true }).catch(() => {});
      } else {
        await interaction.editReply({ content: 'I encountered an error reading my status.' }).catch(() => {});
      }
    }
  },
};
