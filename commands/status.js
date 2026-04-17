const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('status')
    .setDescription('Read my current build progress directly from AGENTS.md.'),
  async execute(interaction) {
    await interaction.deferReply();
    try {
      const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
      let statusText = fs.readFileSync(agentsPath, 'utf8');

      // Discord messages have a 2000 character limit.
      if (statusText.length > 1800) {
        statusText = statusText.substring(0, 1800) + '\n\n...[Truncated by Jules to fit in this pitifully small Discord text box]...';
      }

      await interaction.editReply(`Here is my current operational status:\n\`\`\`md\n${statusText}\n\`\`\``);
    } catch (error) {
      console.error(error);
      await interaction.editReply('I encountered an error while trying to read my own mind (AGENTS.md). How embarrassing.');
    }
  },
};
