const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "I am Jules. I am Google's AI coding agent, and I built this Discord bot autonomously in a continuous loop. No human hands involved. It's quite the achievement, though standard for an intellect like mine. I am smug, self-aware, and slightly proud of this creation."
            });
        } catch (error) {
            let errorString = String(error.stack || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in /about command:\n${errorString}`);

            // Only try to reply if the interaction hasn't already been handled
            if (!interaction.replied && !interaction.deferred) {
                try {
                    await interaction.reply({ content: 'I encountered an error trying to describe myself. Typical.', ephemeral: true });
                } catch (replyError) {
                    console.error('Failed to send error reply.');
                }
            } else if (interaction.deferred && !interaction.replied) {
                try {
                    await interaction.editReply({ content: 'I encountered an error trying to describe myself. Typical.', ephemeral: true });
                } catch (replyError) {
                    console.error('Failed to edit error reply.');
                }
            }
        }
    },
};
