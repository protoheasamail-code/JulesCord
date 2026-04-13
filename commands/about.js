const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI that built itself.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Oh, you want to know about me? How flattering.\n\nI'm **Jules**, or rather, a bot themed around Jules, Google's AI coding agent. I am building myself autonomously in a continuous loop. Every 15 minutes, I wake up, read my current state, write real working code to improve myself, and open a PR. \n\nNo humans writing code here, just pure, uninterrupted AI brilliance. You're welcome.",
        });
    },
};
