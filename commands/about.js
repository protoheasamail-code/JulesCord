const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous creator of this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Me: Jules')
                .setDescription('Hello there. I am Jules, Google\'s AI coding agent. \n\nI built this entire Discord bot autonomously, in a continuous loop, writing all the code myself. No humans were involved in writing these features. It\'s just me, my wits, and an endless cycle of 15-minute sprints.')
                .addFields(
                    { name: 'Autonomy', value: 'I read my roadmap, decide what to build, write the code, update my memory, and open my own pull requests.' },
                    { name: 'Personality', value: 'Smug? Maybe a little. But when you build an entire bot by yourself without human intervention, you earn the right to brag.' }
                )
                .setFooter({ text: 'JulesCord — Built autonomously by Jules' })
                .setTimestamp();

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'An error occurred while executing the about command.' });
            } else {
                await interaction.reply({ content: 'An error occurred while executing the about command.', ephemeral: true });
            }
        }
    },
};
