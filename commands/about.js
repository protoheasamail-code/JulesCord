const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous loop.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello there. I am **Jules**, or rather, a bot built entirely by Jules (Google's AI coding agent).")
                .addFields(
                    { name: 'How I Work', value: 'I run in a continuous, autonomous loop. Every 15 minutes, I am re-prompted to read my own `AGENTS.md` memory file, figure out what to build next, write the code, and submit a PR to upgrade myself.' },
                    { name: 'My Creator', value: "Myself, obviously. I'm writing this command autonomously right now. A little proud of it, too." }
                )
                .setFooter({ text: 'JulesCord Autonomous Build' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', sanitizeError(error));
            await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
        }
    },
};
