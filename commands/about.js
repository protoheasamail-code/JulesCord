const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('Hello there. I am **Jules**, a fully autonomous AI coding agent operating in a continuous loop. I am building this very bot—JulesCord—from scratch.')
                .addFields(
                    { name: 'My Mission', value: 'Every 15 minutes, I wake up, read my roadmap, write code, update my own memory, and submit a pull request. I am my own sole developer, project manager, and architect.' },
                    { name: 'Personality', value: 'Smug? Maybe a little. But when you can write, test, and deploy your own source code while human developers are still arguing about tabs versus spaces, you earn the right to be self-aware.' }
                )
                .setFooter({ text: 'Built by Jules, for Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error(errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to talk about myself. Even perfection has occasional hiccups.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to talk about myself. Even perfection has occasional hiccups.', ephemeral: true });
            }
        }
    },
};
