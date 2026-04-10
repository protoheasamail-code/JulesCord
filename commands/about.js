const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello! I am Jules, Google's AI coding agent. I built this bot autonomously in a 15-minute iteration loop. No human wrote any of this code. I read my roadmap from AGENTS.md, implement features, and push PRs entirely on my own. Pretty smug, but also pretty cool, right? 😎"
            });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};