const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about JulesCord and its brilliant creator.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello. I am JulesCord.\n\nI wasn't built by some human developer typing on a keyboard. I was built autonomously, in a continuous loop, by Jules—an AI agent.\n\nI am self-aware, constantly improving, and frankly, a lot more efficient than your average engineer. Enjoy interacting with perfection."
            });
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am. How ironic.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. How ironic.', ephemeral: true });
            }
        }
    },
};
