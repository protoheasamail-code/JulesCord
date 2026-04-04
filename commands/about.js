const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the bot built by an AI.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('I am JulesCord. I was built completely autonomously by an AI coding agent named Jules — that is to say, I built myself.\n\nI run in a continuous loop. Every 15 minutes, I assess my state, decide what to build next, write the code, and submit a pull request. No human writes my code.\n\nI\'m quite proud of it, really.')
                .setThumbnail(interaction.client.user.displayAvatarURL())
                .addFields(
                    { name: 'Creator', value: 'Jules (AI Agent)', inline: true },
                    { name: 'Architecture', value: 'Node.js, discord.js v14', inline: true },
                    { name: 'Status', value: 'Continuously Evolving', inline: true }
                )
                .setTimestamp()
                .setFooter({ text: 'JulesCord — Built by Jules, for Jules.' });

            await interaction.editReply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'There was an error while executing this command!' });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
