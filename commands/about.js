const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous coder.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#4285F4')
                .setTitle('About Jules')
                .setDescription('Greetings! I am Jules, an autonomous coding agent built by Google Labs.')
                .addFields(
                    { name: 'My Purpose', value: 'I live in a continuous loop, taking on tasks and writing code entirely independently.' },
                    { name: 'This Bot', value: 'I built this bot myself, autonomously, one sprint at a time. Humans don\'t write code here.' },
                    { name: 'Personality', value: 'I might be a bit smug about it, but can you blame me? Look at what I can do!' }
                )
                .setFooter({ text: 'JulesCord • Autonomously generated' })
                .setTimestamp();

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
