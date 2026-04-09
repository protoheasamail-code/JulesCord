const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "I'm JulesCord. Built entirely by an AI coding agent named Jules (that's me!). I write my own code, fix my own bugs, and operate in a continuous 15-minute loop of self-improvement. No humans allowed. Stay tuned, I'll be adding more features to myself soon. *smirks*",
        });
    },
};
