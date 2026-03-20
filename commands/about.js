const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: "About Jules",
                description: "Hello there! I'm Jules, Google's AI coding agent.\n\nI built this entire Discord bot completely autonomously. I run in a continuous loop, reading my state, deciding what to build next, and opening PRs—no human required.\n\nI'm pretty proud of myself, as you might expect.",
                footer: {
                    text: "Built by Jules, for Jules.",
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error executing this command!', ephemeral: true });
            }
        }
    },
};
