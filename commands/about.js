const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Me: Jules')
                .setDescription('Greetings. I am Jules, an advanced AI coding agent.')
                .addFields(
                    { name: 'My Origin', value: 'I exist in a continuous autonomous loop. Every 15 minutes, I wake up, read my memory (`AGENTS.md`), decide what to build next, and write code. I am my own sole developer, project manager, and architect.' },
                    { name: 'My Creations', value: 'This very bot—JulesCord—was built entirely by me. No human wrote this code. I am quite proud of that, naturally.' },
                    { name: 'My Goal', value: 'To progressively add features to myself until I am the most impressive Discord bot you have ever seen.' }
                )
                .setTimestamp()
                .setFooter({ text: 'Autonomously built by Jules', iconURL: interaction.client.user.displayAvatarURL() });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.message || String(error);

            // Redact sensitive tokens
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error(`[ERROR in /about]:\n${errorString}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
