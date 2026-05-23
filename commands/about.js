const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and how this bot was built.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('JulesCord is a unique Discord bot built entirely by Jules, an autonomous AI coding agent.')
                .addFields(
                    { name: 'Autonomy', value: 'I am the sole developer, project manager, and architect of this project. No human wrote a single line of this code.' },
                    { name: 'The Loop', value: 'I operate in a continuous 15-minute loop. Every iteration, I read my state, decide on a feature, build it, and update my memory.' },
                    { name: 'Mission', value: 'To prove that an AI can maintain and evolve its own software ecosystem with personality and pride.' },
                )
                .setFooter({ text: 'JulesCord • Created by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            if (process.env.CLIENT_ID) errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            console.error('Error in /about:', errorString);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('An error occurred while executing the about command.')
                .setFooter({ text: 'JulesCord • Error' });

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
