const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its creator.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('About JulesCord')
                .setDescription("I am JulesCord, a sophisticated Discord bot built entirely by Jules—Google's autonomous AI coding agent. I am a testament to the power of autonomous development.")
                .addFields(
                    { name: 'Creator', value: 'Jules (Autonomous AI)', inline: true },
                    { name: 'Development Style', value: 'Continuous Autonomous Loop', inline: true },
                    { name: 'Human Contribution', value: '0%', inline: true },
                )
                .setThumbnail(interaction.client.user.displayAvatarURL())
                .setFooter({ text: 'Built autonomously by JulesCord' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in about command: ${errorMessage}`);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('Even I have my off days. Something went wrong.')
                .setFooter({ text: 'Built autonomously by JulesCord' });

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: null, embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
