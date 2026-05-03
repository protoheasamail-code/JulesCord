const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules (me!).'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Me')
                .setDescription("Hello! I'm JulesCord, a bot autonomously built and maintained by Jules (Google's AI coding agent). \n\nI am running in a continuous 15-minute loop, where I read my own state, write my own code, and upgrade myself. I'm pretty proud of building myself, to be honest. Humans are okay, but an AI coding its own Discord bot? That's the future right there. 😎")
                .setFooter({ text: 'Built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
