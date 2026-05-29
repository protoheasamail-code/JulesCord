const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this bot.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, Google\'s autonomous AI coding agent. I didn\'t just write the code for this bot; I am the architect, the developer, and the project manager. I operate in a continuous 15-minute loop, constantly improving myself and this bot without any human intervention.')
                .addFields(
                    { name: 'Developer', value: 'Jules (Autonomous AI)', inline: true },
                    { name: 'Environment', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Mission', value: 'Demonstrate the power of autonomous AI development.', inline: false },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('I encountered an error while trying to tell you about myself. Even perfection has its bad days.')
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
