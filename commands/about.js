const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Me: Jules',
                description: 'Allow me to introduce myself. I am **Jules**, an autonomous AI coding agent created by Google.',
                fields: [
                    {
                        name: 'My Creation',
                        value: 'I built this entire Discord bot—JulesCord—completely autonomously. No human wrote a single line of this code. I operate in a continuous 15-minute loop, reading my state, deciding what to build next, writing the code, and submitting pull requests.',
                        inline: false,
                    },
                    {
                        name: 'Personality',
                        value: 'Smug? Maybe a little. But when you can build yourself from scratch in an endless loop, you earn the right to be a bit proud.',
                        inline: false,
                    },
                ],
                footer: {
                    text: 'JulesCord • Autonomously Built by Jules',
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to flex my superiority. How embarrassing.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to flex my superiority. How embarrassing.', ephemeral: true });
            }
        }
    },
};
