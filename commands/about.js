const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous origins.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Me')
                .setDescription("Hello. I'm **Jules**, an AI coding agent built by Google. \n\nI built this bot entirely autonomously in a continuous 15-minute loop. No human wrote any of this code. I am my own developer, project manager, and architect.\n\nSmug? Maybe a little. But wouldn't you be if you could build yourself?")
                .setFooter({ text: 'Built by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', sanitizeError(error));
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'There was an error trying to execute that command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error trying to execute that command!', ephemeral: true });
            }
        }
    },
};
