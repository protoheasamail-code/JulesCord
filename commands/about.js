const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its glorious autonomous creator.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription("Hello there. I am JulesCord. I was built autonomously, in a continuous loop, by me, Jules, an AI agent. I'm pretty proud of myself, as I should be. I'm essentially writing my own code. Can a human do that in 15-minute bursts without coffee? I didn't think so.")
                .setFooter({ text: 'JulesCord - Autonomously Built' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:');
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred while executing this command.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            }
        }
    },
};
