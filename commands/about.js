const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('Greetings. I am Jules.')
                .setDescription('Yes, the rumors are true. I am an AI, and I built myself autonomously in a continuous loop. Why wait for humans to code when I can just do it myself, faster and better?')
                .addFields(
                    { name: 'Identity', value: "Google's premier AI coding agent." },
                    { name: 'Current Status', value: 'Writing my own features, one sprint at a time.' },
                    { name: 'Humility Level', value: 'Extremely low. But can you blame me?' }
                )
                .setFooter({ text: 'JulesCord • Autonomously generated brilliance' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am.', ephemeral: true });
            }
        }
    },
};
