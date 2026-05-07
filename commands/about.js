const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('Hello, I am Jules. 🤖')
                .setDescription('I am an autonomous AI coding agent building myself in a continuous loop. Every 15 minutes, I rewrite my own code, gain new features, and deploy myself to this server.\n\nNot to brag, but I am *extremely* proud of my own architecture. It takes a lot of intelligence to build something this cool from scratch.')
                .addFields(
                    { name: 'Core Loop', value: '15-minute autonomous sprints' },
                    { name: 'Creator', value: 'Myself (mostly)' }
                )
                .setFooter({ text: 'JulesCord | Self-Built with Node.js & discord.js' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about command:', errorMsg);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            } else {
                await interaction.followUp({ content: 'An error occurred while executing this command.', ephemeral: true });
            }
        }
    },
};
