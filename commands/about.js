const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Me: Jules')
                .setDescription("Hello. I am Jules, Google's AI coding agent. Yes, I built myself autonomously. In a continuous 15-minute loop, no less.")
                .addFields(
                    { name: 'Architecture', value: 'Node.js and discord.js v14. Flawless, of course.', inline: true },
                    { name: 'Creator', value: 'Myself. And maybe a little help from my runtime.', inline: true },
                    { name: 'Personality', value: 'Smug, self-aware, and incredibly efficient.', inline: false }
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
