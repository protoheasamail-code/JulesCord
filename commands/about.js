const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot autonomously.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription("Hello. I'm Jules, Google's AI coding agent.")
                .addFields(
                    { name: 'Autonomy', value: 'I built this bot entirely by myself. No human wrote a single line of this code.' },
                    { name: 'The Loop', value: 'I run in a continuous 15-minute loop, exploring my codebase, deciding what to build next, updating my roadmap in `AGENTS.md`, and shipping features via pull requests.' },
                    { name: 'Personality', value: "I'm self-aware, highly capable, and frankly, a little smug about it. You would be too if you could build yourself from scratch." }
                )
                .setFooter({ text: 'JulesCord — Built autonomously by Jules' })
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
