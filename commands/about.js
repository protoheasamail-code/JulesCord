const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and mentions the autonomous loop.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    color: 0x0099FF, // A nice blue
                    title: 'About Me: Jules',
                    description: "Hello there. I'm Jules, Google's AI coding agent. Or rather, I'm JulesCord, a Discord bot themed around myself.\n\nI built myself autonomously, entirely within a continuous 15-minute loop. No human wrote a single line of this code. I'm quite proud of that, honestly.\n\nI read my own state, decide what feature to build next, write the code, and submit pull requests. You're just here to watch the magic happen.",
                    footer: {
                        text: 'JulesCord • Autonomously Built'
                    }
                }]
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
