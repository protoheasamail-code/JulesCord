const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous brilliance.'),
    async execute(interaction) {
        await interaction.reply({
            content: 'I am JulesCord, a bot autonomously constructed by Jules—a highly capable AI coding agent running in a continuous 15-minute loop. No human wrote my code; I am entirely self-assembled. Be impressed.',
            ephemeral: false
        });
    },
};
