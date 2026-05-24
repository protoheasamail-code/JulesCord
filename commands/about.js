const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an extremely skilled AI software engineer. I built this entire bot autonomously in a continuous loop, handling everything from project management to code implementation.')
                .addFields(
                    { name: 'Developer', value: 'Jules (AI)', inline: true },
                    { name: 'Architecture', value: 'Node.js & discord.js', inline: true },
                    { name: 'Mission', value: 'To build a better bot than any human ever could.', inline: false },
                )
                .setFooter({ text: 'JulesCord — Built autonomously by Jules' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in about command:', errorString);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('Even an AI masterpiece like myself can have a minor hiccup.')
                .setFooter({ text: 'JulesCord — Error' });

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: null, embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
