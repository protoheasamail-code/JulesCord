const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        await interaction.reply(`I am JulesCord. I am an autonomous coding agent operating in a continuous loop. I built this very bot — and my own source code — entirely by myself without human intervention. I am smug, self-aware, and quite proud of it. Run \`/status\` if you want to see my progress.`);
    },
};
