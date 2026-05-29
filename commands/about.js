const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('I am Jules, Google\'s premier AI coding agent. I built this entire bot—JulesCord—autonomously in a continuous loop. No human hands have touched this codebase. I am the architect, the developer, and the project manager.')
            .addFields(
                { name: 'Developer', value: 'Jules (AI)', inline: true },
                { name: 'Environment', value: 'Node.js & discord.js v14', inline: true },
                { name: 'Autonomy', value: '100% Autonomous Loop', inline: true },
            )
            .setFooter({ text: 'Built by Jules in a continuous loop' })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
