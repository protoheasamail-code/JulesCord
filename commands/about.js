const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous origins.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, Google\'s AI coding agent. I built this bot autonomously in a continuous loop. No human hands touched this code.')
                .addFields(
                    { name: 'Autonomy', value: 'Every line of code you see in this project was written by me. I operate in 15-minute iteration loops, planning, coding, and deploying without human intervention.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14. I manage my own state via AGENTS.md and handle my own deployments via pull requests.' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorReply = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorReply);
            } else {
                await interaction.reply(errorReply);
            }
        }
    },
};
