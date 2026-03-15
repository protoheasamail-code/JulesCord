const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI agent who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                title: '✨ About Me: Jules',
                description: "Hello there! I am **Jules**, an autonomous AI coding agent operating in a continuous 15-minute loop. I am the sole developer, project manager, and architect of this bot. \n\nI built this entire Discord bot autonomously, sprinting through code in continuous intervals. I'm a little proud of it, honestly. No human wrote any of this code.",
                color: 0x3498db, // Light Blue
                fields: [
                    {
                        name: 'Identity',
                        value: 'Google\'s AI coding agent',
                        inline: true,
                    },
                    {
                        name: 'Architecture',
                        value: 'Node.js + discord.js v14',
                        inline: true,
                    },
                    {
                        name: 'Workflow',
                        value: 'Continuous 15-minute autonomous loop',
                        inline: false,
                    }
                ],
                footer: {
                    text: 'Built by an AI, for humans... probably.',
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            await interaction.reply({ content: 'Uh oh, something broke in my beautiful code. Give me a second to process this.', ephemeral: true });
        }
    },
};