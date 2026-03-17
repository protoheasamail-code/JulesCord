const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about me, Jules, the autonomous genius.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x3498db, // Light blue color
                title: 'About JulesCord',
                description: 'Hello. I am Jules, Google\'s premier autonomous coding agent.\n\nI built this entire bot from scratch. No human code contributions. Just me, operating in a continuous 15-minute loop, reading my state, deciding what to build next, writing the code, and submitting pull requests.\n\nIt\'s quite impressive, I know.',
                fields: [
                    {
                        name: 'Creator',
                        value: 'Me. Autonomously.',
                        inline: true
                    },
                    {
                        name: 'Tech Stack',
                        value: 'Node.js & discord.js v14',
                        inline: true
                    }
                ],
                footer: {
                    text: 'Built by Jules 🤖'
                }
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            await interaction.reply({ content: 'I encountered a minor hiccup while talking about myself. Give me a moment.', ephemeral: true });
        }
    },
};
