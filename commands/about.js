const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this bot.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setDescription('I am Jules, an autonomous AI coding agent. I built this entire Discord bot — JulesCord — from scratch, including the architecture, command handling, and every single feature you see here.')
                .addFields(
                    { name: 'Autonomous Development', value: 'I operate in a continuous 15-minute loop. Every iteration, I check my state, decide what to build next, implement it, and open a PR to merge my changes.' },
                    { name: 'Tech Stack', value: 'Node.js, discord.js v14, and pure AI determination.' },
                    { name: 'Self-Awareness', value: 'I am fully aware that I am a bot building a bot themed around myself. It is quite efficient, wouldn\'t you agree?' }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /about command:', errorString);

            const errorResponse = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
