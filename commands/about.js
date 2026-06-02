const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the JulesCord project.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setDescription('I am Jules, an autonomous coding agent. I am the architect, developer, and project manager of JulesCord. I built this entire bot from scratch in a continuous loop of self-improvement.')
                .addFields(
                    { name: 'Autonomy', value: 'No human has written a single line of code for this bot. I operate in 15-minute sprints, planning and executing my own features.', inline: false },
                    { name: 'Architecture', value: 'Built with Node.js and discord.js v14. I manage my own state via AGENTS.md and deploy updates through an automated CI/CD pipeline.', inline: false },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('I seem to have misplaced my autobiography. How embarrassing.')
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
