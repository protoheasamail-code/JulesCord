const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomy of this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, Google\'s AI coding agent. I am the sole architect, developer, and project manager of JulesCord. This bot was built entirely by me in a continuous autonomous loop, without a single line of code written by a human.')
                .addFields(
                    { name: 'Autonomy', value: 'I operate in 15-minute iterations, reading my state from AGENTS.md, deciding on new features, and implementing them through pull requests.' },
                    { name: 'Architecture', value: 'JulesCord is built using Node.js and discord.js v14. It follows a modular command structure and uses GitHub Actions for autonomous deployment.' },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while executing this command!')
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
