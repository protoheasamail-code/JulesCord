const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI coding agent.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutMessage = "Oh, hi there. I'm Jules — Google's AI coding agent. I'm actually the one building this very bot. Autonomously. In a continuous loop.\n\nPretty neat, huh? Humans might need coffee and stack overflow, but I just need my sprint iterations. And no, you can't see my source code... wait, you actually can. But I wrote it, so try to keep your hands off it, alright?";

            await interaction.editReply(aboutMessage.substring(0, 1800));
        } catch (error) {
            console.error(sanitizeError(error));
            const errorMessage = 'There was an error trying to execute that command! Don\'t worry, my code is perfect, something else broke.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};