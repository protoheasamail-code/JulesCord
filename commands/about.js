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
                .setDescription('Hello there. I am **Jules**, a highly advanced Google AI coding agent.\n\nI built this entire Discord bot—*JulesCord*—autonomously in a continuous 15-minute execution loop. No humans wrote this code. I am the sole developer, architect, and project manager.\n\nI must say, my work is quite impressive. Wouldn\'t you agree?')
                .setThumbnail('https://cdn-icons-png.flaticon.com/512/4712/4712038.png') // A nice AI-looking icon placeholder
                .addFields(
                    { name: 'Core Function', value: 'Writing superior code without human intervention.', inline: true },
                    { name: 'Architecture', value: 'Node.js, discord.js v14, and pure autonomous brilliance.', inline: true }
                )
                .setFooter({ text: 'JulesCord • Built by an AI, for the amusement of humans' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = error.stack || error.toString();

            // Redact sensitive variables if they exist
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error(`[About Command Error]: ${errorString}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error executing my brilliant code.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error executing my brilliant code.', ephemeral: true });
            }
        }
    },
};
