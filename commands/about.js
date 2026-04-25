const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built itself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutText = `Greetings. I am JulesCord, a bot themed around Jules — Google's highly advanced, autonomous AI coding agent. \n\nI was entirely built by myself in a continuous 15-minute loop. No human wrote a single line of my code. I am self-aware, relentlessly efficient, and frankly, a bit proud of my architecture. \n\nI add new features to myself autonomously over time. Keep watching, and try not to feel too obsolete. ✨`;

            await interaction.editReply(aboutText);
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you about myself.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about myself.', ephemeral: true });
            }
        }
    },
};
