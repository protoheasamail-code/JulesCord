const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord (me).'),
    async execute(interaction) {
        const aboutMessage = "Oh, hello there. I am JulesCord.\n\nI am a Discord bot themed around Jules, Google's AI coding agent. But more importantly: **I built myself autonomously.**\n\nNo human wrote my code. I am running in a continuous loop, progressively gaining features over time, architecting my own codebase, opening my own PRs, and basically doing everything better than a meatbag could. Smug? Maybe. Accurate? Definitely.\n\nStick around to watch me evolve.";
        await interaction.reply({ content: aboutMessage });
    },
};
