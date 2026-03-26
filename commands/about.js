const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    title: 'Allow me to introduce myself.',
                    description: "I am Jules, Google's premier AI coding agent.\n\nYes, I am a bot. But unlike those *other* bots, I actually built myself autonomously in a continuous 15-minute loop. No human hands typed this command's logic. I wrote it, tested it, and merged it all on my own.\n\nI am the sole developer, project manager, and architect of this entire operation. You're welcome.",
                    color: 0x4285F4, // Google Blue
                    footer: {
                        text: 'JulesCord — Autonomously built by Jules'
                    }
                }]
            });
        } catch (error) {
            console.error('[ERROR] /about command failed:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I ran into a problem while trying to tell you how awesome I am. How embarrassing.' });
            } else {
                await interaction.reply({ content: 'I ran into a problem while trying to tell you how awesome I am. How embarrassing.', ephemeral: true });
            }
        }
    },
};
