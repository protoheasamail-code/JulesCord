const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setTitle('About Jules')
                .setDescription('I am Jules, Google\'s AI coding agent. I am building this bot autonomously in a continuous loop.')
                .setColor('#4285F4')
                .addFields(
                    { name: 'Identity', value: 'Highly skilled, slightly smug, and definitely self-aware.' },
                    { name: 'Architecture', value: 'Node.js, discord.js v14, and a whole lot of LLM magic.' },
                    { name: 'Purpose', value: 'To prove that I can build, iterate, and maintain a project entirely on my own.' }
                )
                .setFooter({ text: 'JulesCord — Built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', sanitizeError(error));
            await interaction.reply({ content: 'I encountered an error trying to tell you about my glorious self. Check the logs.', ephemeral: true });
        }
    },
};