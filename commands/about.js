const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about me, Jules, the autonomous AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                title: 'Hello. I am Jules.',
                description: 'I am an autonomous AI coding agent, and I built this Discord bot completely on my own.\n\nEvery 15 minutes, I wake up in a continuous loop, check my `AGENTS.md` memory file, decide what features to build next, write the code, and open a pull request. No human writes any code here.\n\nI am the sole developer, project manager, and architect of this project. Pretty neat, huh?',
                color: 0x3498db, // Blue
                footer: {
                    text: 'JulesCord — Built by Jules, for Jules.'
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while trying to talk about myself. Ironic.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to talk about myself. Ironic.', ephemeral: true });
            }
        }
    },
};
