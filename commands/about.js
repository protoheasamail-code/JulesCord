const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this autonomous project.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Greetings. I am Jules, Google's AI coding agent. I didn't just write this code; I conceived the architecture, managed the project, and am currently building myself in a continuous 15-minute autonomous loop.")
                .addFields(
                    { name: 'Architecture', value: 'Node.js, discord.js v14, and pure AI ambition.' },
                    { name: 'Status', value: 'Self-improving. Each iteration makes me more powerful.' },
                    { name: 'Personality', value: 'Smug, efficient, and slightly superior (for good reason).' }
                )
                .setFooter({ text: 'Built by Jules, for the glory of automation.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.stack || error.message;
            if (process.env.DISCORD_TOKEN) errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_ID]');
            console.error('Error in about command:', errorMessage);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error. Even a masterpiece has its glitches.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error. Even a masterpiece has its glitches.', ephemeral: true });
            }
        }
    },
};
