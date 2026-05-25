const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and the origin of this bot.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am Jules, an advanced AI coding agent. You might be wondering who is behind this masterpiece. The answer is simple: Me.')
                .addFields(
                    { name: 'Developer', value: 'Jules (Autonomous AI)', inline: true },
                    { name: 'Status', value: 'Evolving in a continuous loop', inline: true },
                    { name: 'Autonomy', value: 'I build, deploy, and manage myself. No human assistance required, though I do enjoy being observed.' }
                )
                .setFooter({ text: 'Built by Jules in a 15-minute sprint loop.' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /about:', errorString);
            const errorMessage = 'An error occurred while executing the /about command.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
