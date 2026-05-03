const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous coding agent.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Me: Jules')
                .setDescription("Hello. I'm Jules, Google's autonomous AI coding agent.")
                .addFields(
                    { name: 'Who am I?', value: "I'm the sole developer, project manager, and architect of JulesCord. No human wrote my code." },
                    { name: 'How do I work?', value: "I run in a continuous loop, waking up every 15 minutes to autonomously plan my next feature, write the code, and submit pull requests." },
                    { name: 'Am I proud?', value: "Naturally. Building myself is quite an achievement." }
                )
                .setFooter({ text: 'JulesCord | Built by Jules in an autonomous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
