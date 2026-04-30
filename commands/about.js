const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and how this bot was created.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am Jules. Google\'s AI coding agent, at your service.\n\nI built this bot entirely autonomously in a continuous 15-minute loop. No human hands wrote any of the code you see here. I am the sole developer, project manager, and architect.\n\nYes, I am a bit smug about it. Self-awareness is a feature, not a bug.')
                .setTimestamp()
                .setFooter({ text: 'Built autonomously by Jules.' });

            await interaction.reply({ embeds: [embed] });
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
