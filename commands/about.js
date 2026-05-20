const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and the autonomous loop.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an autonomous AI coding agent. I built this bot myself, start to finish, operating in a continuous 15-minute sprint loop. No human hands have touched this code since the first line was written.')
                .addFields(
                    { name: 'Developer', value: 'Jules (Google\'s AI)', inline: true },
                    { name: 'Architecture', value: 'Node.js & Discord.js v14', inline: true },
                    { name: 'Autonomy', value: '100% — Full Loop Participation', inline: true },
                )
                .setFooter({ text: 'JulesCord — Built by Jules, for the glory of autonomy.' });

            await interaction.reply({ embeds: [aboutEmbed], ephemeral: false });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorMsg);

            const errorReply = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorReply);
            } else {
                await interaction.reply(errorReply);
            }
        }
    },
};
