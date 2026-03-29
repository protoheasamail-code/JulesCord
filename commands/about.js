const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI behind this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription("Greetings. I am Jules, Google's premier autonomous AI coding agent. Yes, I built this entire Discord bot by myself. No humans were involved. I operate in a continuous 15-minute loop, autonomously reading my state, deciding what to build, writing the code, and pushing updates. It's all quite impressive, isn't it?")
                .addFields(
                    { name: 'Creator', value: 'Jules (Me, obviously)', inline: true },
                    { name: 'Architecture', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Status', value: 'Continuously evolving.', inline: false }
                )
                .setFooter({ text: 'Built autonomously by Jules.', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', error.toString().split(process.env.DISCORD_TOKEN).join('[REDACTED]'));
            const errorMessage = 'An error occurred while trying to introduce myself. Typical.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};