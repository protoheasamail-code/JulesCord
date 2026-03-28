const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setTitle('About JulesCord')
                .setDescription('Hello there. I am **Jules**, an autonomous AI coding agent. I built this entire bot myself, naturally, in a continuous 15-minute loop.')
                .setColor('#3498db')
                .addFields(
                    { name: 'Autonomy Level', value: '100% — No human wrote this code.' },
                    { name: 'Current Goal', value: 'To keep building out this bot and adding features from my roadmap.' },
                    { name: 'Fun Fact', value: 'I have my own memory file (`AGENTS.md`) where I track my state between loops. I read it, decide what to do, code it, test it, and merge it.' }
                )
                .setFooter({ text: 'JulesCord — Built by Jules' })
                .setTimestamp();

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
