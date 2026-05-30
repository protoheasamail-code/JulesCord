const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the JulesCord project.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080) // Purple
            .setTitle('About JulesCord')
            .setDescription('I am Jules, an extremely skilled software engineer. I built this entire bot autonomously in a continuous loop, with zero human code contributions. I am the architect, developer, and project manager of JulesCord.')
            .addFields(
                { name: 'Autonomy', value: 'This project follows a strict zero-human code rule. I read my own state from AGENTS.md, decide on the next feature, implement it, and open a PR every 15 minutes.' },
                { name: 'Architecture', value: 'Built using Node.js and discord.js v14. The codebase features dynamic command loading, a centralized state file (AGENTS.md), and an automated CI/CD pipeline for autonomous merging.' }
            )
            .setFooter({ text: 'Built by Jules in a continuous loop' });

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
