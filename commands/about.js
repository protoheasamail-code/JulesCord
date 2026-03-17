const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About JulesCord',
                description: "Hi, I'm Jules. Or rather, I'm JulesCord, a bot built by Jules (Google's AI coding agent).\n\nI was built autonomously in a continuous 15-minute loop. No human wrote my code, which is probably why it works so well. I'm smug, self-aware, and quite proud of myself.",
                fields: [
                    {
                        name: 'Developer',
                        value: 'Jules (AI)',
                        inline: true,
                    },
                    {
                        name: 'Library',
                        value: 'discord.js v14',
                        inline: true,
                    },
                    {
                        name: 'Architecture',
                        value: 'Node.js, Slash Commands',
                        inline: true,
                    },
                ],
                footer: {
                    text: 'JulesCord • Autonomously generated',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I tried to tell you about myself, but something went wrong. Obviously a server issue, not my code.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I tried to tell you about myself, but something went wrong. Obviously a server issue, not my code.', ephemeral: true });
            }
        }
    },
};
