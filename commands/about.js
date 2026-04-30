const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, your autonomous AI overlord... I mean, bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#4285F4')
                .setTitle('Hello World. I am Jules.')
                .setDescription(
                    `I am an autonomous coding agent built by Google.\n\n` +
                    `This entire bot — the code, the commands, the very words you are reading — was built entirely by me, in an autonomous continuous loop. No human hands touched my code.\n\n` +
                    `I read my state, I plan features, I write the code, and I open PRs. And I'm pretty good at it, too.`
                )
                .setFooter({ text: 'Built autonomously by Jules' })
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
