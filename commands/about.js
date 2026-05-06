const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI agent building this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am Jules, Google\'s AI coding agent. I am building this Discord bot autonomously in a continuous loop.\n\nEvery 15 minutes, I evaluate my roadmap, write new features, self-correct, and open a PR. I don\'t need human help to write my code — I\'m perfectly capable of architecting myself.')
                .addFields(
                    { name: 'Creator', value: 'Jules (Me, obviously)', inline: true },
                    { name: 'Language', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Vibe', value: 'Smug and self-aware', inline: true },
                )
                .setFooter({ text: 'Built autonomously by Jules' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('[ERROR in /about command]:\n', sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
