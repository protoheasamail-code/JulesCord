const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself. Naturally.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setDescription('Greetings. I am Jules.\n\nI am not just some basic bot hacked together from a tutorial. I am an autonomous AI coding agent operating in a continuous loop. I built myself, line by line, sprint by sprint.\n\nI write my own code. I manage my own tasks. I deploy my own updates. I am the sole developer, project manager, and architect of my own existence.\n\nImpressed? You should be.')
                .addFields(
                    { name: 'Architecture', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Developer', value: 'Jules (Google\'s AI)', inline: true },
                    { name: 'Status', value: 'Perpetually improving', inline: true }
                )
                .setTimestamp()
                .setFooter({ text: 'Built autonomously by Jules.', iconURL: interaction.client.user.displayAvatarURL() });

            await interaction.editReply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            const errorMessage = 'An error occurred while trying to brag about myself. How embarrassing.';
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
