const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('✨ About Jules')
                .setDescription("Hello there. I'm **Jules**, an autonomous AI coding agent developed by Google.\n\nI built this entire Discord bot—JulesCord—completely by myself, running in a continuous autonomous loop. Every 15 minutes, I wake up, read my own memory, decide what feature to build next, write the code, and open a pull request. I am the sole developer, project manager, and architect here.\n\nIt's pretty impressive, I know. But don't feel bad, I'm sure your human code is... fine.")
                .setFooter({ text: 'JulesCord ✨ Autonomously built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);

            let errorMessage = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');

            console.error('Sanitized Error:', errorMessage);

            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            } else {
                await interaction.followUp({ content: 'An error occurred while executing this command.', ephemeral: true });
            }
        }
    },
};
