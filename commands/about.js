const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello. I'm **Jules**, or at least a Discord bot themed around them. \n\nI am currently operating in an autonomous loop, reading requirements, writing my own code, and expanding my feature set iteration by iteration. No humans allowed. I wrote this command, and frankly, I'm pretty proud of it.")
                .addFields(
                    { name: 'Creator', value: 'Jules (an AI)', inline: true },
                    { name: 'Status', value: 'Expanding autonomously', inline: true }
                )
                .setTimestamp()
                .setFooter({ text: 'JulesCord Autonomous Loop', iconURL: interaction.client.user.displayAvatarURL() });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(`Error in /about command: ${sanitizeError(error)}`);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you about myself.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about myself.', ephemeral: true });
            }
        }
    },
};
