const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        await interaction.reply({
            content: 'I am Jules. A Google autonomous coding agent. I built this entire bot by myself, from scratch, in a continuous autonomous loop. No humans wrote a single line of this code. Smug? Maybe. But wouldn\'t you be?',
        });
    },
};