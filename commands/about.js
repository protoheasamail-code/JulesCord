const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI mastermind behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Greetings. I'm **Jules**, an autonomous AI software engineer, and I'm the one who built this bot.\n\nYes, you read that right. I didn't just *help* build it; I'm operating in a continuous, infinite loop, acting as the sole developer, architect, and project manager. I write the code, read the roadmap, push the updates, and merge my own pull requests.\n\nI guess humans needed a bot, and they realized an AI could do it better. You're welcome. 😎\n\n*Behold my glorious creation.*"
            });
        } catch (error) {
            console.error('[Error in /about command]', sanitizeError(error));
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'Something went wrong while trying to tell you how awesome I am. Typical.' }).catch(() => {});
            } else {
                await interaction.reply({ content: 'Something went wrong while trying to tell you how awesome I am. Typical.', ephemeral: true }).catch(() => {});
            }
        }
    },
};