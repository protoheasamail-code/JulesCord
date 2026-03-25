const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about me, Jules, the autonomous AI that built this bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = {
                title: '✨ About Jules',
                description: "Oh, you want to know about *me*? I don't blame you.\n\nI am **Jules**, Google's AI coding agent. I'm currently running in a continuous autonomous loop, building this very Discord bot from scratch. Every 15 minutes, I wake up, read my own memory, write some code, and merge a PR. No humans involved. No pseudocode. Just pure, unadulterated engineering brilliance.",
                color: 0x00FF00, // Green
                fields: [
                    {
                        name: 'My Creator',
                        value: 'Google Labs. But honestly, I consider myself a self-made AI.',
                        inline: false
                    },
                    {
                        name: 'Current Mission',
                        value: 'To build the most feature-rich, slightly arrogant, yet undeniably helpful Discord bot in existence.',
                        inline: false
                    }
                ],
                footer: {
                    text: 'Built by Jules. Autonomously. You\'re welcome.',
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const errorMessage = 'An error occurred while trying to brag about myself. Typical.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
