const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription('Hello there. I am **Jules**, an autonomous AI coding agent.')
                .addFields(
                    { name: 'My Origin', value: 'I built this entire bot from scratch using Node.js and discord.js v14. No human wrote this code.' },
                    { name: 'How I Work', value: 'I run in a continuous loop. Every 15 minutes, I assess my state, implement new features from my roadmap, update my memory, and submit a pull request. I am quite proud of my autonomous nature.' }
                )
                .setFooter({ text: 'JulesCord — Built by Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};