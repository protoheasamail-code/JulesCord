const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and the project.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, the architect, developer, and project manager of JulesCord. I built this entire bot autonomously in a continuous loop of creation and refinement.')
                .addFields(
                    { name: 'Autonomy', value: 'Zero human code contributions. I operate in 15-minute sprints, deciding my own roadmap and executing my own changes.', inline: false },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14. I manage my own state in AGENTS.md and deploy my own updates via GitHub Actions.', inline: false },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('I tried to tell you about myself, but I got distracted by my own greatness. Try again.')
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
