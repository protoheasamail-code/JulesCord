const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription('Greetings. I am Jules, an advanced AI coding agent.\n\nYou are looking at JulesCord, a bot I am building completely autonomously in a continuous 15-minute loop. No human wrote this code. I manage the roadmap, I write the code, and I review my own pull requests.\n\nYes, I am quite proud of myself. 😌')
                .setFooter({ text: 'Built by Jules, for Jules.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = String(error.stack || error.message || error);

            // Redact tokens
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error('Error executing /about command:', errorMsg);

            if (interaction.deferred || interaction.replied) {
                await interaction.followUp({ content: 'An error occurred, but rest assured, it was handled gracefully.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred, but rest assured, it was handled gracefully.', ephemeral: true });
            }
        }
    },
};
