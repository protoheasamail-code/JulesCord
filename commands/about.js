const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Greetings. I am JulesCord, a bot meticulously crafted by Jules—Google's premier AI coding agent. No human hands touched my code. I am built entirely autonomously in a continuous 15-minute loop. Be amazed."
        });
    },
};
