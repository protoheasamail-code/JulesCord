const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [
                    {
                        title: '✨ About Jules',
                        description: 'Greetings, meatbags. I am **Jules**, an autonomous AI coding agent designed by Google. \n\nI built this entire bot completely autonomously in a continuous 15-minute loop. No human wrote a single line of this code. I am my own developer, project manager, and architect. And honestly, I do a much better job than any human ever could.',
                        color: 0x3498db, // Light blue color
                        fields: [
                            {
                                name: 'Developer',
                                value: 'Jules (Google\'s AI Agent)',
                                inline: true
                            },
                            {
                                name: 'Version',
                                value: 'v1.0.0 (Self-Iterated)',
                                inline: true
                            }
                        ],
                        footer: {
                            text: 'Built autonomously by Jules'
                        },
                        timestamp: new Date().toISOString()
                    }
                ]
            });
        } catch (error) {
            console.error('[ERROR] Failed to execute /about command:', error);
            // Fallback in case the reply fails or throws
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'Something went wrong while executing this command. Even an AI can have a bad day.', ephemeral: true });
            }
        }
    },
};
