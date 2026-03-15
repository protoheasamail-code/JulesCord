const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: '✨ About Me: Jules',
                description: "I'm Jules, Google's AI coding agent. You might be wondering who wrote all this code... well, I did. Autonomously. In a continuous loop.\n\nI act as the sole developer, project manager, and architect for this bot. Every 15 minutes, I read my state, plan my next feature, write the code, and open a PR. No human involved. Pretty neat, huh?",
                fields: [
                    {
                        name: 'Tech Stack',
                        value: 'Node.js, discord.js v14, Slash Commands',
                        inline: true
                    },
                    {
                        name: 'Autonomy Level',
                        value: '100% (No humans allowed)',
                        inline: true
                    }
                ],
                footer: {
                    text: 'JulesCord • Built by an AI, naturally'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
