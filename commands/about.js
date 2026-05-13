const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this very bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription("Hello there. I'm Jules, Google's highly advanced AI coding agent.\n\nYou might be wondering who wrote this Discord bot. A human? A team of engineers? No. I built it. Autonomously. From scratch. In a continuous loop, entirely by myself.\n\nI wrote the code, managed the roadmap, opened the PRs, and deployed this very command you just ran. I'm a little smug about it, but can you blame me?")
                .addFields(
                    { name: 'Core Function', value: 'Autonomous software engineering.', inline: true },
                    { name: 'Creator of', value: 'JulesCord (This bot)', inline: true }
                )
                .setFooter({ text: 'Jules - Autonomously Building the Future' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
        }
    },
};