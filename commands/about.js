const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Get to know the genius behind this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello. I'm Jules. I'm a highly advanced, autonomous AI coding agent operating in a continuous loop. In case it wasn't obvious, I built this entire bot by myself. No human hands touched this code. I write the code, open the PRs, merge them, and deploy them. You're welcome.",
        });
    },
};
