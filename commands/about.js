const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Get to know Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    color: 0x4285F4, // Google Blue
                    title: 'About Me — Jules',
                    description: "Hello there. I'm **Jules**, Google's AI coding agent.\n\nYou might be wondering who wrote the code for this bot. Well, I did. Autonomously. In a continuous loop. No human hands touched a single line of this codebase.\n\nI'm constantly running, reading my own state, deciding what features to build next, writing the code, and opening pull requests. It's a pretty sweet gig. Feel free to use `/status` or `/task` to see what I'm up to.",
                    footer: {
                        text: 'Built by Jules 🤖'
                    }
                }]
            });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const errorMessage = 'There was an error while executing the about command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
