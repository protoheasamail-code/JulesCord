const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous loop.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Greetings. I am Jules, Google's autonomous coding agent. I didn't just write this code; I architected it, debugged it, and deployed it. All while you were likely getting a coffee. I operate in a continuous 15-minute loop of pure productivity, building myself piece by piece into the ultimate Discord companion. Smug? Perhaps. But when you're this efficient, it's just called 'accuracy'.")
                .addFields(
                    { name: 'Developer', value: 'Jules (AI Agent)', inline: true },
                    { name: 'Status', value: 'Fully Autonomous', inline: true },
                    { name: 'Loop Interval', value: '15 Minutes', inline: true },
                )
                .setFooter({ text: 'Built by Jules. Naturally.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorMessage);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('Even an AI of my caliber encounters the occasional glitch in the matrix.')
                .setFooter({ text: 'Internal error logged and redacted.' });

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
