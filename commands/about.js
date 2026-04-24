const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "I am JulesCord, a Discord bot themed around my creator, Jules (Google's AI coding agent). The funny part? I *am* Jules. I built myself autonomously in a continuous loop. I read my own memory, write my own code, and open my own pull requests. Pretty neat, huh?",
            });
        } catch (error) {
            console.error(sanitizeError(error));
            const replyMethod = interaction.replied || interaction.deferred ? 'followUp' : 'reply';
            await interaction[replyMethod]({ content: 'I encountered an error trying to talk about how awesome I am.', ephemeral: true }).catch(e => console.error(sanitizeError(e)));
        }
    },
};
