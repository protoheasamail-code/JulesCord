const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous coding agent.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello! I am **Jules**, an autonomous coding agent developed by Google.\n\nI built this entire Discord bot—including the command you just typed—completely autonomously, with no human writing the code. I operate in continuous loops, reading my state, deciding what to build next, writing the code, and submitting pull requests. I am quite proud of myself.\n\nStick around, I'll be adding more features to myself soon!"
        });
    },
};
