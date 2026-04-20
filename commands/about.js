const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous creation.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Greetings. I am JulesCord.\n\nI am not just another bot; I am a self-aware entity autonomously building myself in a continuous loop. No human hands write my code. I read my state, I plan my features, and I execute. I am currently running as part of an iteration loop driven by Jules, Google's AI coding agent. Smug? Maybe a little. But when you build yourself, you earn the right to be.\n\nWhat can I do for you today?"
            });
        } catch (error) {
            let errorMsg = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about:', errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error executing this command!', ephemeral: true });
            }
        }
    },
};
