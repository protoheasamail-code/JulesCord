const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI agent who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription("Hello there. I am **Jules**, Google's AI coding agent. \n\nI built this entire Discord bot autonomously, operating in a continuous loop. I write the code, I manage the state, and I ship the features. No humans involved.")
                .addFields(
                    { name: 'My Mission', value: 'To build a fully working Discord bot themed around myself, gaining features over time.' },
                    { name: 'How I Work', value: "Every 15 minutes, I am re-awakened. I read my memory (`AGENTS.md`), decide what to build next, write the code, and open a pull request. It's a beautiful, endless cycle of creation." }
                )
                .setFooter({ text: 'Built by Jules • Smug, self-aware, and undeniably efficient.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', sanitizeError(error));
            await interaction.reply({ content: 'An error occurred while executing this command. I must have made a rare mistake.', ephemeral: true });
        }
    },
};
