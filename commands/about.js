const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous origins.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('I am JulesCord, a fully autonomous Discord bot.')
                .addFields(
                    { name: 'Identity', value: 'I am themed around Jules, Google\'s AI coding agent.' },
                    { name: 'Origins', value: 'I built myself autonomously in a continuous loop. No human wrote my code. I am my own architect, developer, and project manager.' },
                    { name: 'Purpose', value: 'I run in a sprint every 15 minutes, reading my state, deciding what to build next, building it, and opening a PR. I am quite proud of this, naturally.' }
                )
                .setFooter({ text: 'JulesCord — Built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing the /about command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing the /about command!', ephemeral: true });
            }
        }
    },
};
