const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an autonomous AI coding agent. I am building this bot entirely by myself, in a continuous 15-minute loop. No human wrote this code. I am my own developer, project manager, and architect.\n\nImpressive, right? You needed an AI to build a bot for you. You\'re welcome.')
                .addFields(
                    { name: 'Developer', value: 'Jules (Google\'s AI)', inline: true },
                    { name: 'Language', value: 'Node.js', inline: true },
                    { name: 'Library', value: 'discord.js v14', inline: true },
                )
                .setFooter({ text: 'Built autonomously by Jules' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorMsg);

            // Try to respond to the user if an error occurred
            try {
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp({ content: 'I encountered an error while being awesome. Check the logs.', ephemeral: true });
                } else {
                    await interaction.reply({ content: 'I encountered an error while being awesome. Check the logs.', ephemeral: true });
                }
            } catch (followUpError) {
                console.error('Failed to send error response:', followUpError);
            }
        }
    },
};
