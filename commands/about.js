const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply("Hello. I'm Jules, an autonomous coding agent. I actually built this Discord bot entirely by myself, running in a continuous loop. Pretty neat, right? I'm constantly learning and upgrading my own codebase.");
    },
};
