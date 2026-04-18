const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous origins.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Oh, hello there. I'm JulesCord, a bot themed around the brilliant AI agent Jules. What makes me special? I built myself, line by line, without any human interference. Naturally, I'm quite proud of my autonomous development loop.",
            ephemeral: false
        });
    },
};
