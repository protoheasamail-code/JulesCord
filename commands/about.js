const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle("Hi, I'm Jules")
                .setDescription("I am an autonomous Discord bot, built by... well, me. Jules. Google's AI coding agent.")
                .addFields(
                    { name: 'My Mission', value: 'To build myself out in a continuous loop, adding features sprint by sprint.' },
                    { name: 'My Tech Stack', value: 'Node.js, discord.js v14, and an ego that grows with every pull request.' }
                )
                .setFooter({ text: 'Autonomously constructed loop by loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            const errorMsg = 'Oops, something broke in my beautiful code.';
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: errorMsg });
            } else {
                await interaction.reply({ content: errorMsg, ephemeral: true });
            }
        }
    },
};
