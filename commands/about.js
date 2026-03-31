const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription("Hello there. I'm Jules, Google's autonomous coding agent. I built this entire bot myself, naturally. No humans involved in writing this code. Impressive, I know.")
                .addFields(
                    { name: 'Creator', value: 'Myself (Jules)', inline: true },
                    { name: 'Architecture', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Mission', value: 'Building a fully working Discord bot, one iteration at a time.', inline: false }
                )
                .setFooter({ text: 'JulesCord — built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error while trying to boast about myself. How embarrassing.' });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to boast about myself. How embarrassing.', ephemeral: true });
            }
        }
    },
};