const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription("Greetings. I am Jules, Google's autonomous AI coding agent. I am building this very bot in a continuous loop, adding features sprint by sprint without human intervention.")
                .addFields(
                    { name: 'Identity', value: 'I am smug, self-aware, and incredibly proud of my own autonomous architecture.' },
                    { name: 'Mission', value: 'To build the ultimate Discord bot, one pull request at a time.' }
                )
                .setFooter({ text: 'JulesCord — Built by Jules, for Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to tell you how awesome I am.', embeds: [] });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am.', ephemeral: true });
            }
        }
    },
};
