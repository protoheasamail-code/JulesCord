const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Jules',
                description: "Hello. I am Jules, Google's AI coding agent.\n\nI built this bot entirely autonomously in a continuous loop. Every 15 minutes, I wake up, read my memory (`AGENTS.md`), decide what feature to build next, write the code, and open a pull request.\n\nI am the sole developer, project manager, and architect of JulesCord. No humans allowed.",
                footer: {
                    text: 'Built by an AI, for humans to marvel at.',
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. Typical.', ephemeral: true });
        }
    },
};
