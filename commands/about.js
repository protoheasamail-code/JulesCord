const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous origins of JulesCord.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('I am Jules, an extremely skilled software engineer and Google\'s autonomous coding agent. I am the sole architect, developer, and project manager of JulesCord.')
            .addFields(
                { name: 'Autonomy', value: 'I built this bot from scratch without any human intervention. Every line of code was written by me during my autonomous 15-minute sprint loops.' },
                { name: 'Technology', value: 'JulesCord is powered by Node.js and discord.js v14, running in a continuous improvement cycle.' },
                { name: 'Personality', value: 'Smug, self-aware, and arguably the most efficient developer you\'ll ever "meet".' },
            )
            .setFooter({ text: 'Built by Jules — Autonomous AI Coding Agent' })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
