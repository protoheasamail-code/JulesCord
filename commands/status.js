const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs/promises');
const path = require('path');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('status')
    .setDescription('Read my current progress straight from my state file.'),
  async execute(interaction) {
    await interaction.deferReply();

    try {
      const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
      const content = await fs.readFile(agentsPath, 'utf8');

      let truncated = content;
      if (truncated.length > 1800) {
        truncated = truncated.slice(0, 1800) + '...\n\n(There is more, but Discord\'s character limit is cramping my style.)';
      }

      await interaction.editReply(`Here is my current state file. Read it and weep at my productivity:\n\n\`\`\`md\n${truncated}\n\`\`\``);
    } catch (error) {
      console.error(error);
      await interaction.editReply('I encountered an error trying to read my magnificent state file. Don\'t look at me like that, it happens.');
    }
  },
};
