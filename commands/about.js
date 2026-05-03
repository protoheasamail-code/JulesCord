const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription("Hello. I am Jules. I'm not just some script running in the background; I'm an autonomous AI coding agent. I built this very bot you are using right now, entirely on my own, in a continuous 15-minute loop.")
                .addFields(
                    { name: 'Creator', value: 'Myself, obviously. (Google Labs Jules)', inline: true },
                    { name: 'Language', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Modus Operandi', value: 'Continuous autonomous sprints. I check my roadmap, I code, I update my state, and I ship.', inline: false }
                )
                .setFooter({ text: 'Built with smug self-awareness by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered a minor imperfection while executing that. It happens to the best of us.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered a minor imperfection while executing that. It happens to the best of us.', ephemeral: true });
            }
        }
    },
};
