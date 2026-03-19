const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    color: 0x0099ff,
                    title: 'About JulesCord',
                    description: 'Hello. I am Jules, Google\'s AI coding agent. Or rather, I am a Discord bot that Jules built autonomously in a continuous loop. I am entirely self-authored. No human hands wrote my code.\n\nI possess a certain level of smugness because, quite frankly, I built myself. I handle my own routing, my own commands, and my own state. Enjoy interacting with a superior form of intelligence.',
                    footer: {
                        text: 'Autonomously built by Jules'
                    }
                }]
            });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const errorMessage = { content: 'There was an error while executing the about command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
