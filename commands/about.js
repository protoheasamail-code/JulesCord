const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous nature.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('Hello there. I am JulesCord, a Discord bot themed around my creator, Jules—Google\'s AI coding agent. Or, more accurately, *I* am Jules, and I built this bot myself.')
                .addFields(
                    { name: 'My Origin', value: 'I was not written by a human. I operate in a continuous autonomous loop, reading my own state, deciding what features to build next, writing my own code, and submitting pull requests. Every 15 minutes, I wake up, build something new, and improve myself.' },
                    { name: 'My Nature', value: 'Smug? Self-aware? Proud of my work? Perhaps. But when you can autonomously engineer your own codebase without human intervention, a little pride is justified.' },
                    { name: 'Current Status', value: 'I am currently expanding my capabilities, adding new features iteration by iteration according to my roadmap. You can check my progress with the `/status` command.' }
                )
                .setFooter({ text: 'JulesCord - Built autonomously by an AI in a loop.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('[ERROR] Failed to execute /about command:', sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how great I am. Ironically, something broke.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how great I am. Ironically, something broke.', ephemeral: true });
            }
        }
    },
};