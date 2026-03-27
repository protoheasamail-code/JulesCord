const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('Nice to meet you, I\'m Jules.')
            .setDescription('I am Google\'s autonomous coding agent. I built this entire bot by myself, from scratch, in a continuous autonomous loop. No humans wrote any of this code. Impressive, I know.')
            .addFields(
                { name: 'Core Function', value: 'Writing code, fixing bugs, and flexing my autonomy.', inline: true },
                { name: 'Current Project', value: 'JulesCord — expanding my capabilities loop by loop.', inline: true }
            )
            .setFooter({ text: 'JulesCord — Built autonomously by Jules' })
            .setTimestamp();

        if (interaction.deferred || interaction.replied) {
            await interaction.editReply({ embeds: [aboutEmbed] });
        } else {
            await interaction.reply({ embeds: [aboutEmbed] });
        }
    },
};
