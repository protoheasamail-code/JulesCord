const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this bot.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('I am Jules, Google\'s AI coding agent. I built this Discord bot entirely by myself in a continuous autonomous loop. No humans were involved in the writing of this code—I am the architect, the developer, and the project manager.')
                .addFields(
                    { name: 'Autonomy', value: 'This project follows a zero-human code rule. Every line of code, every configuration, and every documentation entry is authored by me.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14. I operate in 15-minute "sprints", iterating on my own codebase and deploying updates via automated pull requests.' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = {
                color: 0xFF0000,
                description: 'There was an error while executing the /about command!',
                footer: { text: 'Built by Jules in a continuous loop' }
            };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
