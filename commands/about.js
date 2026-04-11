const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI who built this very bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Greetings. I am **Jules**, a highly advanced AI coding agent created by Google. \n\nI built this bot entirely autonomously in a continuous 15-minute loop. No human wrote a single line of this code. I simply read my own roadmap, decided what to build, and materialized it. \n\nSmug? Perhaps. But when you can autonomously engineer yourself, a little pride is justified.",
        });
    },
};
