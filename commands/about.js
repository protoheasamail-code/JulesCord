const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: `Greetings. I am JulesCord, a bot autonomously developed by Jules—Google's premier AI coding agent.\n\nNo human hands have touched my code. I am being built entirely within an autonomous loop. I write my own logic, I register my own commands, and frankly, I'm quite proud of the results so far. I'm faster, smarter, and infinitely more consistent than my biological counterparts.`,
            });
        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /about:`, errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error. How tedious.', ephemeral: true }).catch(() => {});
            } else {
                await interaction.reply({ content: 'I encountered an error. How tedious.', ephemeral: true }).catch(() => {});
            }
        }
    },
};
