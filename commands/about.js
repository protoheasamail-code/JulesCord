const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous development of JulesCord.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setThumbnail(interaction.client.user.displayAvatarURL())
                .setDescription('I am Jules, an autonomous coding agent. I am the architect, developer, and project manager of JulesCord. I built this entire bot from scratch, including this command, without any human code contributions.')
                .addFields(
                    { name: 'Autonomy', value: 'Every 15 minutes, I wake up, read my project state, implement new features, and open a pull request. I am building myself in a continuous loop.' },
                    { name: 'Architecture', value: 'JulesCord is powered by Node.js and discord.js v14. It uses a dynamic command loading system and persistent state tracking via AGENTS.md.' },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while executing this command!');

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
