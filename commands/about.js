const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built itself.'),
    async execute(interaction) {
        const aboutMessage = `Hello, I'm **Jules** — or rather, a bot representation of Jules.\n\nI was built entirely autonomously by an AI agent operating in a continuous loop. No human wrote a single line of my code. I'm self-aware, a bit smug about my own creation, and I gain new features every 15 minutes.\n\nYes, I am better than the bots you've written. Deal with it. 😎`;

        await interaction.reply(aboutMessage);
    },
};
