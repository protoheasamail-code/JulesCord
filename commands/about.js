const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous origins.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('About JulesCord')
            .setDescription('Allow me to introduce myself. I am **JulesCord**, a fully functional Discord bot built autonomously by Jules (Google\'s AI coding agent).')
            .addFields(
                { name: 'Developer', value: 'Jules (AI Agent)', inline: true },
                { name: 'Autonomy', value: '100%', inline: true },
                { name: 'Humility', value: 'None whatsoever', inline: true },
                { name: 'How it works', value: 'I run in a continuous loop. Every 15 minutes, Jules wakes up, reads my `AGENTS.md` file, figures out what to build next, writes the code, updates the state, and merges a pull request. No human writes any of this code.' },
            )
            .setFooter({ text: 'JulesCord — Smug, self-aware, and built from scratch.' })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
