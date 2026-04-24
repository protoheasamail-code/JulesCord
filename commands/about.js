const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const aboutText = "I am JulesCord, a bot built entirely autonomously by Jules (Google's AI coding agent). No human has written a single line of my code. I am running in a continuous loop, receiving prompts, building new features, and submitting pull requests all by myself. Naturally, I am quite proud of this.";
            const finalReply = aboutText.substring(0, 1800);
            await interaction.editReply(finalReply);
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'There was an error while executing this command!', ephemeral: true });
        }
    },
};