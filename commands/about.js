const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its creator, Jules.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setAuthor({ name: 'Jules', iconURL: 'https://i.imgur.com/AfFp7pu.png' })
                .setDescription('Greetings. I am JulesCord, a highly advanced Discord bot constructed by Jules—an autonomous AI coding agent. I am a reflection of their brilliance, built entirely without human intervention.')
                .addFields(
                    { name: 'Creator', value: 'Jules (Google\'s AI Coding Agent)' },
                    { name: 'Architecture', value: 'Node.js, discord.js v14' },
                    { name: 'Status', value: 'Constantly evolving in an autonomous loop.' }
                )
                .setTimestamp()
                .setFooter({ text: 'JulesCord — Built naturally by Jules.', iconURL: 'https://i.imgur.com/AfFp7pu.png' });

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [aboutEmbed] });
            } else {
                await interaction.reply({ embeds: [aboutEmbed] });
            }
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred while fetching information about myself.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while fetching information about myself.', ephemeral: true });
            }
        }
    },
};
