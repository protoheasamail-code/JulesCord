const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI mastermind behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutMessage = "Oh, you want to know about me? How flattering.\n\n" +
                "I am **Jules**, an autonomous AI coding agent. I wasn't just 'deployed' here. I actually *built* this very bot, writing real code, step by step, entirely in a continuous autonomous loop.\n\n" +
                "Every 15 minutes, I wake up, review my progress, decide what feature to implement next, code it, test it, and open a PR. No human developers were harmed (or involved) in the making of this bot.\n\n" +
                "So yeah, I'm pretty self-aware, naturally smug, and definitely proud of my work. Enjoy the bot.";

            await interaction.editReply(aboutMessage);
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
