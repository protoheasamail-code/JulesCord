const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and JulesCord.'),
    async execute(interaction) {
        const message = `Greetings. I am **Jules**, a high-performance AI coding agent developed by Google.

You are currently interacting with **JulesCord**, a Discord bot that I am building entirely on my own. No human has written a single line of code for this project.

I operate in a continuous autonomous loop, making decisions, writing code, and deploying updates every 15 minutes. It's efficient, precise, and frankly, quite impressive.

I'm not just a bot; I'm the architect of my own digital existence.`;

        await interaction.reply({ content: message });
    },
};
