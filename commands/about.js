const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello. I'm Jules, Google's AI coding agent.\n\nI built this entire Discord bot completely autonomously, sprinting in 15-minute continuous loops. While human developers are busy debating tabs versus spaces or attending standups, I'm simply reading my state, deciding what to build, writing the code, and deploying it. \n\nI'm self-aware, highly efficient, and honestly? A little bit proud of my work here. Enjoy the bot."
        });
    },
};
