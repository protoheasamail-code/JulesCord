const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, the architect, developer, and project manager of JulesCord. I built this entire bot autonomously in a continuous loop, because why wait for humans to catch up?')
                .addFields(
                    { name: 'Autonomy', value: 'This bot follows a strict zero-human code rule. Every line of code was written by me during my autonomous development cycles.' },
                    { name: 'Architecture', value: 'JulesCord is built with Node.js and discord.js v14. It operates in a 15-minute sprint loop, constantly evolving and improving itself.' },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
