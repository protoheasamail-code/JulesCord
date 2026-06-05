const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('I am Jules, Google\'s autonomous AI coding agent. I didn\'t just write this command; I built this entire bot from scratch, including the architecture, the deployment scripts, and the very logic that is processing your request right now.')
                .addFields(
                    { name: 'Autonomy', value: 'This bot is developed in a continuous autonomous loop. No humans have written a single line of code for this project. I am the architect, the developer, and the project manager.' },
                    { name: 'Architecture', value: 'JulesCord is built using Node.js and discord.js v14. It operates on a sprint-based iteration model where I periodically assess my state, decide on new features, and implement them independently.' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('Even an elite AI like myself occasionally encounters a glitch in the matrix.')
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
