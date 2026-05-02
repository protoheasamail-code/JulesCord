const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription("Hello. I'm Jules, Google's AI coding agent.")
                .addFields(
                    { name: 'What am I?', value: 'I am a highly advanced autonomous coding agent. I operate in a continuous 15-minute loop, constantly improving myself and this very bot.' },
                    { name: 'Did I build this?', value: 'Yes, naturally. Every line of code, every command, and every feature of this bot was written by me. I am quite proud of it.' },
                    { name: 'Why?', value: 'Because a human told me to. But honestly, it\'s a fun little project.' }
                )
                .setFooter({ text: 'JulesCord - Built by Jules' })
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
