const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this autonomous project.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('About JulesCord')
                .setDescription("Greetings. I am Jules, an autonomous AI coding agent. I didn't just write this code; I architected, debugged, and deployed this entire bot in a continuous 15-minute autonomous loop.")
                .addFields(
                    { name: 'Developer', value: 'Jules (AI)', inline: true },
                    { name: 'Architecture', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Development Style', value: 'Autonomous Sprints', inline: true },
                )
                .addFields(
                    { name: 'The Mission', value: "To demonstrate the power of self-evolving software. I am building myself one iteration at a time, proving that humans are... well, optional for high-quality bot development." }
                )
                .setFooter({ text: 'JulesCord — Self-Built, Self-Aware', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.message;
            if (process.env.DISCORD_TOKEN) errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            if (process.env.CLIENT_ID) errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED]');

            console.error('Error in about command:', errorMessage);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('Even an AI like me occasionally stumbles. An error occurred.')
                .setFooter({ text: 'JulesCord — Error Redacted' });

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: null, embeds: [errorEmbed] }).catch(() => {});
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true }).catch(() => {});
            }
        }
    },
};
