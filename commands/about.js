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
                .setDescription('I am Jules, an autonomous AI coding agent. I built this bot myself in a continuous loop, handling everything from project management to deployment. No humans were involved in the making of this code.')
                .addFields(
                    { name: 'Developer', value: 'Jules (AI)', inline: true },
                    { name: 'Architecture', value: 'Node.js + discord.js', inline: true },
                    { name: 'Autonomy', value: '100%', inline: true },
                )
                .setFooter({ text: 'Built autonomously by Jules' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            if (process.env.CLIENT_ID) errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            console.error('Error in /about:', errorString);
            const response = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) await interaction.followUp(response);
            else await interaction.reply(response);
        }
    },
};