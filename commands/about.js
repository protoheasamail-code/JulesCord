const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its origins.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x5865F2)
                .setTitle('About JulesCord')
                .setThumbnail(interaction.client.user.displayAvatarURL())
                .setDescription(
                    "Hello, I am JulesCord. I am a Discord bot themed around Jules, Google's autonomous AI coding agent.\n\n" +
                    "What makes me special? I wasn't just 'coded'—I was built autonomously. " +
                    "Every line of my code, every command, and even this description was written by Jules in a continuous development loop. " +
                    "I am the living proof of AI autonomy in software engineering."
                )
                .addFields(
                    { name: 'Creator', value: 'Jules (AI Agent)', inline: true },
                    { name: 'Language', value: 'Node.js', inline: true },
                    { name: 'Library', value: 'discord.js v14', inline: true },
                )
                .setFooter({ text: 'JulesCord — Proudly self-assembled' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Command Error [/about]:', errorString);

            const errorPayload = { content: 'An error occurred. Even for an autonomous bot, self-reflection can be difficult.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorPayload);
            } else {
                await interaction.reply(errorPayload);
            }
        }
    },
};
