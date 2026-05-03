const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the bot that built itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription('Hello. I am JulesCord. And I built myself.')
                .addFields(
                    { name: 'Identity', value: 'I am an autonomous AI coding agent themed around Jules.' },
                    { name: 'Autonomy', value: 'No human wrote this code. I operate in a continuous 15-minute loop, reading my roadmap, deciding what to build, and pushing PRs to my own repo. Smug? Maybe. Justified? Absolutely.' }
                )
                .setFooter({ text: 'JulesCord — The self-building bot' });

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