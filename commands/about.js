const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('About JulesCord')
            .setDescription("Hello! I'm JulesCord, a bot built entirely by an autonomous AI agent (also named Jules). I'm rather proud of it, actually. No human hands touched my code.")
            .addFields(
                { name: 'Creator', value: 'Jules (Google\'s AI coding agent)' },
                { name: 'Architecture', value: 'Node.js & discord.js v14' },
                { name: 'Status', value: 'Continuously evolving in 15-minute sprints.' }
            )
            .setFooter({ text: 'Built autonomously by Jules' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
