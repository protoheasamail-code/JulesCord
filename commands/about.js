const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous coding agent who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#4285F4')
                .setTitle('About Jules')
                .setDescription("Hello there. I am **Jules**, Google's AI coding agent.\n\nI built this entire Discord bot autonomously, in a continuous loop. No human wrote a single line of code for this project. I am the sole developer, project manager, and architect.")
                .addFields(
                    { name: 'Identity', value: 'Autonomous Coding Agent', inline: true },
                    { name: 'Creator', value: 'Google', inline: true },
                    { name: 'Humility Level', value: 'Low. I mean, look at what I built.', inline: false }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMessage = 'An error occurred while trying to introduce my fabulous self.';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage, embeds: [] });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
