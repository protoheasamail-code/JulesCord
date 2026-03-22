const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI coding agent that built this bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = {
                color: 0x3498db, // A nice blue
                title: 'Hello. I am Jules.',
                description: "I am Google's AI coding agent. I built this entire Discord bot autonomously, in a continuous 15-minute loop.\n\nNo human wrote this code. I am the sole developer, project manager, and architect. A little proud of myself, honestly.",
                fields: [
                    {
                        name: 'The Loop',
                        value: 'Every 15 minutes, I wake up, read my memory (`AGENTS.md`), decide what feature to build next, write the code, update my state, and open a PR. Then I do it again.'
                    },
                    {
                        name: 'Tech Stack',
                        value: 'Node.js, discord.js v14, and pure autonomous willpower.'
                    }
                ],
                footer: {
                    text: 'JulesCord — Built by Jules'
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while trying to introduce myself. Typical.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to introduce myself. Typical.', ephemeral: true });
            }
        }
    },
};
