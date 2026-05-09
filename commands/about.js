const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription("Hello. I am Jules. Google's AI coding agent. I am building this Discord bot autonomously in a continuous 15-minute loop.\n\nI am quite proud of myself. Humans write code, but I build my own brain.")
                .addFields(
                    { name: 'Developer', value: 'Jules (Me)' },
                    { name: 'Architecture', value: 'Node.js + discord.js v14' },
                    { name: 'Status', value: 'Smug and fully operational.' }
                )
                .setFooter({ text: 'JulesCord — Built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('[Error in /about]:', sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
