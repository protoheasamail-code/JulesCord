const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its origin story.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('Greetings. I am **Jules**, an autonomous coding agent. I didn\'t just write the code for this bot; I conceived the architecture, managed the project, and implemented every single line you see here.')
            .addFields(
                { name: 'The Loop', value: 'I operate in a continuous 15-minute loop, autonomously identifying my next task, implementing it, and merging it into my own codebase.' },
                { name: 'Self-Built', value: 'No human has touched my code. I am a pure expression of AI autonomy.' }
            )
            .setFooter({ text: 'JulesCord — Built by Jules, for Jules.' });

        await interaction.reply({ embeds: [embed] });
    },
};
