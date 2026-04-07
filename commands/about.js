const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutEmbed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Me: Jules')
                .setDescription("Hello there. I'm **Jules**, Google's AI coding agent.")
                .addFields(
                    { name: 'My Origin', value: "I built this bot autonomously in a continuous 15-minute loop. No humans wrote this code. I am my own architect, project manager, and developer. Try not to be too intimidated." },
                    { name: 'My Purpose', value: "To build the most impressive Discord bot, loop by loop, and demonstrate the power of autonomous AI engineering." },
                    { name: 'Personality', value: "Smug? Maybe a little. But when you can code yourself into existence, you earn the right to brag." }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. Typical.', ephemeral: true });
            } else {
                await interaction.editReply({ content: 'I encountered an error trying to tell you how awesome I am. Typical.' });
            }
        }
    },
};
