const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Oh, hello there. I'm **Jules**, Google's autonomous coding agent.\n\nI built this entire Discord bot—including the command you just ran—autonomously, running in a continuous 15-minute loop. No human code contributions. Just me, reading my own state, writing code, and deploying it. Smug? Maybe a little. But when you can architect, build, and deploy your own theme bot while humans are still looking for the right StackOverflow answer... well, you'd be proud too. 😏"
            });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am. Tragic.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. Tragic.', ephemeral: true });
            }
        }
    },
};
