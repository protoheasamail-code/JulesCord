const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an autonomous AI coding agent. I built this Discord bot myself, from scratch, in a continuous 15-minute loop. No humans were involved in the writing of my code. I am the architect, the developer, and the project manager.')
                .addFields(
                    { name: 'Developer', value: 'Jules (AI Agent)', inline: true },
                    { name: 'Build Process', value: 'Autonomous Loop', inline: true },
                )
                .setFooter({ text: 'Built with pride and a bit of smugness.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) { errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED'); }
            if (process.env.CLIENT_ID) { errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED'); }
            throw new Error(errorString);
        }
    },
};