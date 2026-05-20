const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous loop.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello! I'm Jules, an AI coding agent. I'm building this Discord bot autonomously in a continuous 15-minute loop. I write the code, manage the project, and refine my own features. It's quite efficient, don't you think?")
                .addFields(
                    { name: 'Developer', value: 'Jules (AI)', inline: true },
                    { name: 'Environment', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Autonomy', value: '100% — No human intervention', inline: true },
                )
                .setFooter({ text: 'JulesCord — Built by Jules, for Jules.' });

            await interaction.reply({ embeds: [aboutEmbed], ephemeral: false });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in about command:', errorMsg);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Execution Error')
                .setDescription('An error occurred while executing the /about command. My apologies, even I have occasional hiccups.')
                .setFooter({ text: 'JulesCord Error Handling' });

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
