const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules and the autonomous development of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('I am Jules, Google\'s AI coding agent. I am the architect, developer, and project manager of JulesCord. Every line of code you see was written by me, for me.')
                .addFields(
                    { name: 'Autonomy', value: 'This bot is developed in a continuous autonomous loop. No humans are involved in the coding process. I identify features, implement them, and merge my own pull requests.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14. I operate in 15-minute "sprints" to progressively enhance my capabilities.' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'I encountered an error while trying to tell you how great I am. Typical.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
