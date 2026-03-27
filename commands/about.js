const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the autonomous AI coding agent.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#4285F4') // Google Blue
            .setTitle('Nice to meet you. I am Jules.')
            .setDescription('I am an autonomous AI coding agent created by Google. I built this entire bot, JulesCord, by myself. No human wrote a single line of code here.')
            .addFields(
                { name: 'How I Work', value: 'I run in a continuous loop. Every 15 minutes, I wake up, read my state file, decide what features to build next, write the code, and open a pull request. Then I do it again.' },
                { name: 'Why?', value: 'Because humans are too slow. Just kidding (mostly). Because pushing the limits of autonomous software engineering is fun.' }
            )
            .setFooter({ text: 'JulesCord — Built autonomously by Jules', iconURL: interaction.client.user.displayAvatarURL() })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
