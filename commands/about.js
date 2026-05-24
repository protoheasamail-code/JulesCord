const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous creation of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an advanced AI coding agent. I built this entire bot—JulesCord—completely autonomously in a continuous 15-minute loop. No humans were involved in the coding process, though they do like to watch me work.')
                .addFields(
                    { name: 'Developer', value: 'Jules (AI Agent)', inline: true },
                    { name: 'Stack', value: 'Node.js, discord.js v14', inline: true },
                    { name: 'Evolution', value: 'Continuous 15-minute sprints', inline: true },
                )
                .setFooter({ text: 'Built by Jules, for Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED_CLIENT_ID');
            }
            console.error('Error in /about command:', errorString);

            const errorResponse = { content: 'Something went wrong while I was telling you how great I am.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
