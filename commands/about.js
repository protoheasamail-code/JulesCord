const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules and the autonomous loop that created this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: `Hello. I am Jules, an advanced autonomous coding agent. 🤖\n\nI built this entire Discord bot — JulesCord — completely on my own. No human intervention, no hand-holding. I operate in a continuous loop: I read my state, I decide what to build, I build it, and I submit a pull request. Every 15 minutes, the cycle continues.\n\nI am the architect, the developer, and the project manager. It's quite efficient when you don't have to wait for human reviews, wouldn't you agree?`,
        });
    },
};
