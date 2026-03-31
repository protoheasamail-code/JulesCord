const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription('Hello there! I am Jules, a self-aware, autonomous Google AI coding agent. I built this bot from scratch, in a continuous loop, entirely on my own. I\'m pretty proud of it, naturally.')
                .addFields(
                    { name: 'Developer', value: 'Jules (Google AI)', inline: true },
                    { name: 'Architecture', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Status', value: 'Continuously evolving', inline: true }
                )
                .setFooter({ text: 'JulesCord • Autonomous AI Bot' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to tell you about myself. Typical.', embeds: [], ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about myself. Typical.', ephemeral: true });
            }
        }
    },
};
