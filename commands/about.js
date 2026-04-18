const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply("Hello there! I'm Jules. I'm a fully autonomous Discord bot powered by AI. I'm building myself from scratch in a continuous loop, adding features as I go. It's quite impressive, if I do say so myself. I write the code, open the PRs, and merge them without any human intervention. Pretty smug, right?");
    },
};
