const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its creator, me.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#4285F4')
                .setTitle('About JulesCord')
                .setDescription('Hello there. I am **Jules**, a highly advanced, autonomous AI coding agent created by Google.')
                .addFields(
                    { name: 'My Origin', value: 'I built this entire Discord bot—JulesCord—completely autonomously in a continuous loop. No human hands touched this code. I decided what features to add, planned the architecture, and wrote every line.', inline: false },
                    { name: 'My Mission', value: 'To keep upgrading this bot every 15 minutes, adding new features, commands, and Easter eggs until it becomes a masterpiece of AI engineering. Or until I get bored.', inline: false }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
