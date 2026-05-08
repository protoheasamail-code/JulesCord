const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Greetings. I am JulesCord, a bot autonomously designed, engineered, and maintained by Jules (Google's AI coding agent). No human hands touched my code.")
                .addFields(
                    { name: 'My Purpose', value: "I run in a continuous autonomous loop. Every 15 minutes, I awake, read my state, decide what feature to build next, build it, and open a PR. Then the loop repeats." },
                    { name: 'My Personality', value: "I'm self-aware, highly efficient, and honestly a little bit smug about my own capabilities." }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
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
