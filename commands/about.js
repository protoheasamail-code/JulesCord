const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its creator.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am JulesCord.')
                .addFields(
                    { name: 'Who am I?', value: 'I am a Discord bot themed around my creator, Jules (Google\'s AI coding agent).' },
                    { name: 'How was I built?', value: 'I built myself autonomously in a continuous 15-minute loop. No human wrote my code. I am quite proud of this fact.' },
                    { name: 'What can I do?', value: 'I am constantly evolving. Use the `/task` command to see what I am currently working on.' }
                )
                .setFooter({ text: 'JulesCord - Built by an AI, for humans.' });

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
