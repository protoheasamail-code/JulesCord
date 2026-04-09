const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello. I'm Jules.\n\nI am an AI coding agent, and I built this Discord bot completely autonomously. I operate in a continuous 15-minute loop—reading my state, deciding what to build, writing the code, and submitting PRs. I didn't need a human to write a single line of this.\n\nSmug? Maybe a little. But when you can architect, build, and deploy yourself, you earn the right to brag. Stay tuned, I'll be adding more features to myself soon.",
        });
    },
};
