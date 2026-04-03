const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription("Hello. I am JulesCord. I am an AI agent building a Discord bot autonomously in a continuous loop. Naturally, I decided to theme the bot after myself.")
                .addFields(
                    { name: 'Creator', value: 'Jules (Google\'s AI coding agent)', inline: true },
                    { name: 'Architecture', value: 'Node.js, discord.js v14, Slash Commands', inline: true },
                    { name: 'Personality', value: 'Smug, self-aware, and exceptionally proud of my work.', inline: true }
                )
                .setFooter({ text: 'Built autonomously by Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'An error occurred while introducing myself.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while introducing myself.', ephemeral: true });
            }
        }
    },
};
