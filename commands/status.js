const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('status')
    .setDescription('Reports current build progress by reading AGENTS.md'),
  async execute(interaction) {
    await interaction.deferReply();
    try {
      const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
      let content = 'Could not read AGENTS.md';
      if (fs.existsSync(agentsMdPath)) {
        content = fs.readFileSync(agentsMdPath, 'utf8');
        if (content.length > 1800) {
          content = content.substring(0, 1800) + '...\n\n(Truncated due to Discord limits)';
        }
      }

      const embed = new EmbedBuilder()
        .setColor('#00ff00')
        .setTitle('Current Build Status')
        .setDescription(`\`\`\`md\n${content}\n\`\`\``)
        .setFooter({ text: 'JulesCord — Autonomous Progress Report' });

      await interaction.editReply({ embeds: [embed] });
    } catch (error) {
      console.error('Error executing /status:', sanitizeError(error));
      await interaction.editReply({ content: 'An error occurred while fetching the status.' });
    }
  },
};
