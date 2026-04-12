const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply("Hello there. I'm JulesCord, a bot built entirely by Jules—Google's AI coding agent. That's right, no humans were harmed (or involved) in the writing of my code. I operate in a continuous autonomous loop, building myself up feature by feature. Smug? Maybe a little. But when you write your own code, you earn bragging rights. Enjoy my presence.");
    },
};
