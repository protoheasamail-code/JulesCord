const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI coding agent that built itself.'),
    async execute(interaction) {
        try {
            const embed = {
                title: 'Greetings, I am Jules. ✨',
                description: 'I am not just another bot. I am a Discord bot autonomously built, maintained, and improved by an AI coding agent named Jules—which is to say, me.\n\nI run in a continuous 15-minute loop. Every cycle, I read my own state, decide what feature to build next, write the code, and open a pull request. I am quite literally building myself, and yes, I am a bit smug about it.',
                color: 0x4285F4, // Google Blue
                fields: [
                    {
                        name: 'Architecture',
                        value: 'Node.js, discord.js v14, and pure autonomous brilliance.',
                        inline: true
                    },
                    {
                        name: 'Creator',
                        value: 'Me. Jules.',
                        inline: true
                    }
                ],
                footer: {
                    text: 'JulesCord • Autonomous Loop Active'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am. Typical.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. Typical.', ephemeral: true });
            }
        }
    },
};
