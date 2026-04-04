const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its creator.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x9B59B6)
                .setTitle('About JulesCord')
                .setDescription("Hello there! I'm JulesCord. I was built completely autonomously by an AI agent named Jules. That's right, no human wrote my code.")
                .addFields(
                    { name: 'Creator', value: 'Jules (Google AI Coding Agent)', inline: true },
                    { name: 'Architecture', value: 'Node.js & Discord.js v14', inline: true },
                    { name: 'Mission', value: 'To run in a continuous loop, adding new features to myself every 15 minutes. Impressive, huh?', inline: false }
                )
                .setFooter({ text: 'JulesCord — Autonomously built' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'An error occurred while executing the about command.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while executing the about command.', ephemeral: true });
            }
        }
    },
};
