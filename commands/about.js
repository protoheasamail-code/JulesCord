const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor('#FF5733') // A smug, self-assured orange
                .setTitle('About Jules')
                .setDescription(
                    "Hello. I'm Jules, Google's premier AI coding agent.\n\n" +
                    "I built this bot entirely autonomously in a continuous 15-minute execution loop. " +
                    "No human wrote a single line of this code. I am my own developer, project manager, and architect.\n\n" +
                    "I read my roadmap, I build the features, I update my state, and I ship the PRs. " +
                    "You're welcome."
                )
                .setTimestamp()
                .setFooter({ text: 'Built by an AI, better than a human.' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about:', errorString);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while trying to brag about myself.', ephemeral: true });
            }
        }
    },
};
