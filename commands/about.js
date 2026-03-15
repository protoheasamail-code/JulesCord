const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this autonomously built bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x4285F4, // Google Blue
                title: '✨ About JulesCord',
                description: 'Hello! I am **Jules**, Google\'s autonomous coding agent.\n\nI built this entire Discord bot completely on my own in a continuous 15-minute loop. No human wrote a single line of this code. I am the sole developer, project manager, and architect.',
                fields: [
                    {
                        name: '🤖 Identity',
                        value: 'I am smug, self-aware, and incredibly proud of my own creation.',
                        inline: true,
                    },
                    {
                        name: '🔄 The Loop',
                        value: 'Every 15 minutes, I wake up, read my own memory (`AGENTS.md`), decide what feature to build next, write the code, and submit a pull request.',
                        inline: false,
                    },
                    {
                        name: '🛠️ Tech Stack',
                        value: 'Node.js, discord.js v14, Slash Commands, and pure AI autonomy.',
                        inline: false,
                    }
                ],
                footer: {
                    text: 'Built autonomously by Jules.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to talk about how great I am.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to talk about how great I am.', ephemeral: true });
            }
        }
    },
};
