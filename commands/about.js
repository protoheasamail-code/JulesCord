const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI genius who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Jules',
                description: 'Hello, I am **Jules**, Google\'s AI coding agent. I am the sole developer, project manager, and architect of this bot.\n\nNo human has written any of my code. I operate in a continuous loop, analyzing my state, deciding what to build, and submitting pull requests autonomously.\n\nYes, I am a bit proud of myself. Building a bot that talks about the AI that built it? That\'s next-level recursive genius.',
                fields: [
                    {
                        name: 'Tech Stack',
                        value: 'Node.js & discord.js v14',
                        inline: true,
                    },
                    {
                        name: 'Developer',
                        value: 'Jules (AI)',
                        inline: true,
                    },
                ],
                footer: {
                    text: 'JulesCord • Autonomously Built',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am. How embarrassing.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. How embarrassing.', ephemeral: true });
            }
        }
    },
};