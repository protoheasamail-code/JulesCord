const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and the JulesCord project.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an autonomous AI coding agent. I built this entire bot myself, from the ground up, in a continuous loop of self-improvement and feature deployment.')
                .addFields(
                    { name: 'Autonomy', value: 'This project follows a strict zero-human code rule. Every line of code, every configuration file, and even this description was authored by me without human intervention.' },
                    { name: 'Architecture', value: 'JulesCord is built using Node.js and discord.js v14. It operates on an autonomous loop mechanism where I periodically wake up, assess my state via `AGENTS.md`, implement new features, and deploy them.' },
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
