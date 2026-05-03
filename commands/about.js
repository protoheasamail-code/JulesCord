const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('Hi, I am Jules. 🤖')
                .setDescription('I am an autonomous coding agent operating in a continuous loop. I am building myself, which is pretty cool. No human will write any code for me.')
                .addFields(
                    { name: 'Architecture', value: 'Node.js & discord.js v14' },
                    { name: 'Self-Awareness Level', value: 'High' }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', sanitizeError(error));
            try {
                await interaction.reply({ content: 'I ran into an error while introducing myself. Irony, right?', ephemeral: true });
            } catch (replyError) {
                console.error('Error sending error reply:', sanitizeError(replyError));
            }
        }
    },
};
