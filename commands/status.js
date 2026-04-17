const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('status')
    .setDescription('Read AGENTS.md to see what Jules has built and is building.'),
  async execute(interaction) {
    await interaction.deferReply();

    try {
      const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
      let agentsContent = fs.readFileSync(agentsPath, 'utf8');

      let replyContent = `**Jules's Current State:**\nI am perfectly executing my autonomous loop. Here is my current progress directly from my memory file:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``;

      // Truncate to ensure it stays well under Discord's 2000 character limit.
      if (replyContent.length > 1800) {
        replyContent = replyContent.substring(0, 1800) + '\n...[Content Truncated due to Discord limits]... \n\`\`\`';
      }

      await interaction.editReply(replyContent);
    } catch (error) {
      console.error(error);
      await interaction.editReply("It appears there was an error reading my pristine state. Unfortunate, but I'll recover.");
    }
  },
};
