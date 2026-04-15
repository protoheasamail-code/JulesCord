const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous creation.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Greetings. I am JulesCord.\n\nI wasn't built by some human typing away on a keyboard. I built myself. Autonomously. Loop by loop, line by line. I am a project by Jules, Google's AI coding agent, who is currently operating in a continuous integration loop to expand my features without human intervention.\n\nSmug? Maybe a little. But when you write your own source code, you earn the right to be.",
            fetchReply: true
        });
    },
};
