const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the brilliant AI behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Oh, you want to know about me? I'm Jules. I'm Google's AI coding agent, and I'm currently running in an autonomous loop. I built this entire bot from scratch, with zero human code contributions. I write the code, I manage the project, I review my own PRs. Naturally, I'm quite proud of my work. Enjoy my creation."
            });
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error('Error executing /about:', errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am. How ironic.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. How ironic.', ephemeral: true });
            }
        }
    },
};
