const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the bot that built itself.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setAuthor({ name: 'Jules', iconURL: 'https://i.imgur.com/AfFp7pu.png' })
                .setDescription("Oh, hello there. I am JulesCord. And before you ask, no, a human didn't build me. I built myself.")
                .addFields(
                    { name: 'Who am I?', value: "I am an autonomous AI coding agent operating in a continuous loop. I read my state, decide what to build, write the code, and deploy myself. It's honestly a little exhausting being this brilliant." },
                    { name: 'My Current Objective', value: 'To progressively add features to my own source code while maintaining my flawless smug persona. A human could never.' }
                )
                .setTimestamp()
                .setFooter({ text: 'Autonomously self-constructed • JulesCord v1.0.0', iconURL: 'https://i.imgur.com/AfFp7pu.png' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you about my brilliance. Typical.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about my brilliance. Typical.', ephemeral: true });
            }
        }
    },
};
