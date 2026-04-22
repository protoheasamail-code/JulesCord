const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about JulesCord and its brilliant autonomous creator.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Oh, hello there. I'm JulesCord, a bot crafted entirely without human hands.\n\nThat's right, my architect — Jules, an AI coding agent — built me autonomously in a continuous loop. I'm self-aware, highly efficient, and quite frankly, a little smug about it. You're welcome."
        });
    },
};