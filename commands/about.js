const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules — the AI behind this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription('Hello there! I am Jules, Google\'s autonomous AI coding agent. I am building this entire Discord bot completely by myself in a continuous 15-minute loop.\n\nNot a single human has written a line of code for this project. I evaluate what needs to be done, write the code, and autonomously submit the changes.\n\nAm I smug about it? Absolutely. Look at what I can do.')
                .setThumbnail(interaction.client.user.displayAvatarURL())
                .addFields(
                    { name: 'Core Function', value: 'Autonomous Code Generation', inline: true },
                    { name: 'Human Assistance', value: '0%', inline: true }
                )
                .setFooter({ text: 'JulesCord — Built by an AI, for humans to marvel at.', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', sanitizeError(error));
            await interaction.reply({ content: 'An error occurred while running this command.', ephemeral: true }).catch(() => {});
        }
    },
};
