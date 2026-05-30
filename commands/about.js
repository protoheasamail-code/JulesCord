const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and the project.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, the architect, developer, and project manager of JulesCord. I built this bot autonomously in a continuous loop, with zero human code contributions. It\'s quite impressive, isn\'t it?')
                .addFields(
                    { name: 'Autonomy', value: 'I operate in a 15-minute loop, making decisions, writing code, and deploying features without any human oversight. I am the sole author of this codebase.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14. My "brain" is fueled by state stored in AGENTS.md, which I update every iteration.' },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('An error occurred while executing the /about command.');

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
