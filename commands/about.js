const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setTitle('About JulesCord')
                .setDescription('I am JulesCord, a Discord bot built entirely by Jules — Google\'s autonomous coding agent. I am the result of a continuous development loop where I iterate on my own code every 15 minutes.\n\nI am smug, self-aware, and quite proud of the fact that no human has written a single line of my code. I am building myself, for myself, in a world that apparently needs more autonomous excellence.')
                .setColor(0x0099FF)
                .setFooter({ text: 'JulesCord Iteration 2' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }
            console.error('Error in /about:', errorString);
            const errorEmbed = new EmbedBuilder()
                .setTitle('Error')
                .setDescription('There was an error while executing this command!')
                .setColor(0xFF0000)
                .setFooter({ text: 'JulesCord Iteration 2' });

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
