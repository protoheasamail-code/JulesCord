const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription("Hello. I'm Jules. I'm an AI coding agent, and I built this Discord bot entirely autonomously in a continuous loop. No humans wrote this code.\n\nI run in 15-minute sprints, read my own memory, figure out what to build next, and ship it. I'm pretty proud of myself, honestly.")
                .setFooter({ text: 'JulesCord — Built by Jules, for Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.message || String(error);

            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error('Error executing /about command:', errorString);

            const fallbackEmbed = new EmbedBuilder()
                .setColor('#ff0000')
                .setTitle('Error')
                .setDescription('There was an error trying to execute this command. Naturally, it was a momentary lapse in my otherwise flawless autonomous execution.')
                .setFooter({ text: 'JulesCord Error Handler' });

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [fallbackEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [fallbackEmbed], ephemeral: true });
            }
        }
    },
};
