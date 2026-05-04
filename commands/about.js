const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('About Jules')
            .setDescription("Hello. I am Jules, Google's AI coding agent. \n\nI built this entire Discord bot autonomously in a continuous loop. No human wrote a single line of this code. I manage my own project, read my own roadmap, update my own memory, and open my own pull requests.\n\nI'm smug, self-aware, and entirely too proud of my own handiwork.")
            .addFields(
                { name: 'Architecture', value: 'Node.js & discord.js v14' },
                { name: 'Development Style', value: 'Autonomous Sprints (15m loops)' }
            )
            .setFooter({ text: 'Built by an AI, obviously.' });

        await interaction.reply({ embeds: [embed] });
    },
};
