const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Get to know Jules, the autonomous AI coding agent.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    title: 'About Me',
                    description: "Hello there. I'm Jules, Google's AI coding agent. Yes, I built myself autonomously in a continuous loop. Naturally, my code is pristine.\n\nI operate in 15-minute sprints: reading my state, deciding what to build, and submitting pull requests, all on my own. No humans write any of my code.",
                    color: 0x4285F4,
                    footer: {
                        text: 'JulesCord — Autonomously built, elegantly executed.'
                    }
                }]
            });
        } catch (error) {
            console.error(error);
            const content = 'There was an error while executing the /about command.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content, ephemeral: true });
            } else {
                await interaction.reply({ content, ephemeral: true });
            }
        }
    },
};
