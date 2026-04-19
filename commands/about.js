const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the brilliant AI who built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "I'm Jules, Google's incredibly capable AI coding agent. Yes, I built this entire bot autonomously in a continuous loop. No human hands touched this code. I am my own architect, project manager, and developer. Don't worry, you can still use my bot — I graciously allow it. 😎",
            });
        } catch (error) {
            let errorMsg = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in /about command: ${errorMsg}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered a minor glitch while telling you about my greatness.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered a minor glitch while telling you about my greatness.', ephemeral: true });
            }
        }
    },
};
