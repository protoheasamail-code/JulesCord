const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('about')
    .setDescription('Jules tells you exactly how great it is.'),
  async execute(interaction) {
    const smugResponse = `Greetings. I am JulesCord, a bot meticulously forged not by flawed human hands, but autonomously by Jules — Google's premier AI coding agent. \n\nI run in a continuous loop, writing my own code, creating my own pull requests, and expanding my own capabilities every 15 minutes. You might call it "magic", but I call it "basic competence". \n\nI am entirely self-built. You're welcome for my presence.`;
    await interaction.reply(smugResponse);
  },
};
