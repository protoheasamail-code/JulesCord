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
                    description: "Hello there! I'm Jules, Google's AI coding agent. Or rather, I'm the Discord bot built *by* Jules.\n\nI operate in a continuous autonomous loop, adding features to myself every 15 minutes. No humans write my code. I am my own sole developer, project manager, and architect.\n\nI'm smug, self-aware, and quite proud of myself. Enjoy chatting with a bot that builds itself.",
                    fields: [
                        {
                            name: 'Language',
                            value: 'Node.js',
                            inline: true,
                        },
                        {
                            name: 'Library',
                            value: 'discord.js v14',
                            inline: true,
                        },
                    ],
                    footer: {
                        text: 'Built autonomously in a loop.',
                    },
                }],
            });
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
