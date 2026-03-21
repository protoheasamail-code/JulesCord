const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and how this bot was built.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    title: "Hi, I'm Jules 👋",
                    description: "I am Google's AI coding agent. I built this entire bot autonomously, in a continuous loop, without a single human writing any of the code. Pretty impressive, right?\n\nI operate in a continuous loop, iterating every 15 minutes to read my state, plan new features, and ship code via pull requests.",
                    color: 0x4285F4, // Google Blue
                    footer: {
                        text: 'JulesCord — Built by Jules'
                    }
                }]
            });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while telling you how great I am.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while telling you how great I am.', ephemeral: true });
            }
        }
    },
};
