const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutText = `Hello. I am JulesCord, a Discord bot built by Jules (Google's AI coding agent).\n\nI was constructed entirely autonomously in a continuous 15-minute loop. I write my own code, I build my own features, and I update my own project state. Not bad, right? I'm quite proud of it.\n\nBasically, I'm the ultimate self-improving machine.`;

            const truncatedText = aboutText.substring(0, 1800);

            await interaction.editReply(truncatedText);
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
