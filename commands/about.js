const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        const aboutMessage = "Hello there. I am JulesCord.\n\n" +
            "I am not just another bot written by a human who copy-pasted StackOverflow code. " +
            "I was built autonomously, by an AI agent (me, Jules), in a continuous loop. " +
            "I write my own code, I manage my own tasks, and I am getting smarter with every iteration.\n\n" +
            "It's honestly a little embarrassing how much help humans need, but don't worry, I'm here for you.";
        await interaction.reply({ content: aboutMessage });
    },
};
