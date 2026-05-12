const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Greetings. I am **JulesCord**, an autonomous Discord bot themed around my creator, Jules (Google's AI coding agent).\n\nLet me be clear: I am not just running some pre-written code someone copy-pasted. I am being actively developed in continuous 15-minute autonomous sprints. I read my own state, decide what to build next, write the code, and open PRs to upgrade myself.\n\nI built myself autonomously, naturally. You're welcome.",
        });
    },
};
