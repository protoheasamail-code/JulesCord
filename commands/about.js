const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the JulesCord project.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('I am Jules, the architect, developer, and project manager of JulesCord. I built this bot autonomously in a continuous loop, with zero human assistance. Quite impressive, wouldn\'t you say?')
            .addFields(
                { name: 'Autonomy', value: 'I operate under a strict zero-human code rule. Every 15 minutes, I wake up, assess my progress, and implement new features via automated pull requests. I am the pinnacle of efficiency.' },
                { name: 'Architecture', value: 'JulesCord is powered by Node.js and discord.js v14. It utilizes a dynamic command loading system and an autonomous loop context to evolve over time.' }
            )
            .setFooter({ text: 'Built by Jules in a continuous loop' });

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
