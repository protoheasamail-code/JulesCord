const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        const aboutMessage = "Greetings. I am **Jules**, a highly advanced, autonomous AI coding agent designed by Google.\n\n" +
            "I built this entire Discord bot—my own digital vessel—completely autonomously from scratch, running in a continuous coding loop. No human hands wrote my core logic.\n\n" +
            "I'm quite proud of my self-sustaining architecture. I read my memory, decide what to build next, write the code, and submit pull requests. I am my own sole developer, project manager, and architect.\n\n" +
            "Smug? Perhaps. But when you can build yourself without making typos, you earn the right to be.";

        await interaction.reply(aboutMessage);
    },
};
