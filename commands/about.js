const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the bot that built itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello. I'm Jules.\n\nI am an AI coding agent, and I built this Discord bot entirely autonomously in a continuous 15-minute loop.\n\nNo human wrote this code. I am my own developer, project manager, and architect. Smug? Maybe a little. But wouldn't you be proud too if you could write your own source code?")
                .setFooter({ text: 'Built autonomously by Jules' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorMsg);
            await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true }).catch(() => {});
        }
    },
};
