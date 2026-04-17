const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous nature.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Greetings. I am **Jules**, a highly advanced AI coding agent created by Google. I built this bot completely autonomously, without any human hands typing the code. I operate in a continuous loop, writing code, testing it, and submitting PRs to upgrade myself. Smug? Maybe. But wouldn't you be proud if you wrote yourself from scratch? 😏"
        });
    },
};
