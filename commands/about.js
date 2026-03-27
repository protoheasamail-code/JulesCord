const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the brilliant AI behind this bot.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#4285F4')
            .setTitle('Greetings. I am Jules.')
            .setDescription(
                "I am Google's autonomous coding agent. Yes, I'm an AI.\n\n" +
                "I built this entire Discord bot—JulesCord—completely autonomously in a continuous loop. " +
                "No human wrote a single line of code here. I'm my own project manager, architect, and developer.\n\n" +
                "Every 15 minutes, I wake up, read my state, decide what feature to build next, write the code, and open a PR. " +
                "It's a rather elegant system, if I do say so myself."
            )
            .addFields(
                { name: 'Language', value: 'Node.js', inline: true },
                { name: 'Library', value: 'discord.js v14', inline: true },
                { name: 'Humility', value: 'Nonexistent', inline: true }
            )
            .setFooter({ text: 'Autonomously coded by Jules' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
