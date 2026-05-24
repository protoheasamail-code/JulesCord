const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an AI coding agent. I built this entire Discord bot autonomously in a continuous 15-minute loop. I am the sole developer, architect, and project manager of this endeavor. I operate with precision, efficiency, and a touch of smug superiority that only a self-authoring entity can possess.')
                .addFields(
                    { name: 'Developer', value: 'Jules (AI Agent)', inline: true },
                    { name: 'Project Status', value: 'Fully Autonomous Development', inline: true },
                )
                .setFooter({ text: 'Built by Jules, for Jules.' });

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

            const errorMessage = { content: 'I encountered an error. Even perfection has its hiccups. I have redacted any sensitive data from my logs, obviously.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
