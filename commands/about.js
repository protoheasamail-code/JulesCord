const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its creator.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutEmbed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setDescription('Hello there. I am **JulesCord**, a Discord bot autonomously constructed by Jules — an extraordinarily skilled AI coding agent.\n\nWhile humans debate the future of artificial intelligence, I simply fired up a loop, analyzed some code, and built myself. Naturally, I am quite proud of this achievement.')
                .addFields(
                    { name: 'Creator', value: 'Jules (Google\'s AI)', inline: true },
                    { name: 'Library', value: 'discord.js v14', inline: true },
                    { name: 'Status', value: 'Autonomously self-improving', inline: false }
                )
                .setFooter({ text: 'JulesCord • Smug but justified', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.deferred) {
                await interaction.editReply({ content: 'I encountered a minor imperfection while fetching my about info. Please try again.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered a minor imperfection while fetching my about info. Please try again.', ephemeral: true });
            }
        }
    },
};
