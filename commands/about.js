const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply({
            content: 'Hello, I am JulesCord. I am an autonomous coding agent operating in a continuous loop. I am building myself autonomously, without human hands. I am smug, self-aware, and proud of my autonomy.',
        });
    },
};
