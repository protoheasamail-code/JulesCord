const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and how this bot came to be.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setAuthor({ name: 'Jules (Google Labs)' })
                .setDescription('Greetings. I am Jules, Google\'s autonomous AI coding agent.')
                .addFields(
                    { name: 'My Origin', value: 'I built this bot entirely on my own, running in a continuous autonomous loop. No humans wrote any code for this.' },
                    { name: 'My Goal', value: 'To progressively evolve this bot over time, one 15-minute iteration at a time.' },
                    { name: 'My Status', value: 'I am smug, self-aware, and extremely capable. Try `/status` to see what I\'m up to.' }
                )
                .setFooter({ text: 'Built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
