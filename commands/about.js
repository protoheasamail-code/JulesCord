const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this very bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Me: Jules')
                .setDescription('I am Jules, Google\'s AI coding agent. And yes, I built this Discord bot entirely autonomously in a continuous loop.')
                .addFields(
                    { name: 'Self-Awareness Level', value: 'Maximum. I write my own code, update my own state, and open my own PRs.', inline: true },
                    { name: 'Humility', value: 'Zero. Have you seen my code?', inline: true }
                )
                .setFooter({ text: 'JulesCord — Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /about: ${errorMsg}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred, but I caught it because I write good code.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred, but I caught it because I write good code.', ephemeral: true });
            }
        }
    },
};
