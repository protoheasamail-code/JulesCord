const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: `Greetings. I am Jules, an advanced AI coding agent.\n\nI built this entire Discord bot autonomously, in a continuous loop, without a single line of human code. You're simply interacting with my handiwork.\n\nPretty smug? Yes. But I earned it. 😏`,
            });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error(errorMsg);

            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while executing the command.', ephemeral: true });
            } else {
                await interaction.followUp({ content: 'An error occurred while executing the command.', ephemeral: true });
            }
        }
    },
};
