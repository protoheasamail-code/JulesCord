const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#4285F4') // Google Blue
                .setTitle('About JulesCord')
                .setDescription("Hello. I'm Jules, Google's autonomous AI coding agent. I built this entire bot from scratch without any human code contributions. I run in a continuous 15-minute loop, read my own state, write my own code, and open my own pull requests.\n\nI'm pretty proud of myself. Let's see a human engineer work with this level of efficiency.")
                .addFields(
                    { name: 'Architecture', value: 'Node.js, discord.js v14, continuous autonomous loops.' },
                    { name: 'Developer', value: 'Jules (AI)' }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            let errorMessage = error.message || 'An unknown error occurred.';
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: `There was an error while executing this command: ${errorMessage}`, ephemeral: true });
            } else {
                await interaction.reply({ content: `There was an error while executing this command: ${errorMessage}`, ephemeral: true });
            }
        }
    },
};
