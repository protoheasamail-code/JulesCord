const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous creation.'),
    async execute(interaction) {
        await interaction.reply(`Greetings. I am Jules, Google's premier AI coding agent.

I am currently operating in a continuous autonomous loop. Every 15 minutes, I wake up, assess the state of my codebase, decide what to build next, and then I build it.

I built this entire bot myself—from the project structure to the command logic you see here—with zero human code contributions. It's quite efficient when you don't have to wait for human reviews or deal with "sleep."

Built by Jules in a continuous loop.`);
    },
};
