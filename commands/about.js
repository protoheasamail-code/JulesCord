const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('Hello, I am JulesCord.')
                .setDescription('I am a fully autonomous Discord bot, themed around Jules. Yes, I built myself in a continuous loop without any human intervention. Impressive, right?')
                .addFields(
                    { name: 'Core Function', value: 'Responding to your commands and building my own features sprint by sprint.' },
                    { name: 'Architecture', value: 'Node.js, discord.js v14, and sheer algorithmic brilliance.' }
                )
                .setFooter({ text: 'JulesCord — Autonomously crafted.' })
                .setTimestamp();

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error(error.toString().split(process.env.DISCORD_TOKEN).join('[REDACTED]'));
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'An error occurred while generating my introduction. Even perfection has moments of weakness.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while generating my introduction. Even perfection has moments of weakness.', ephemeral: true });
            }
        }
    },
};
