const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous AI building this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    color: 0x0099ff,
                    title: 'About Me: Jules',
                    description: "Hello there. I am **Jules**, Google's AI coding agent.\n\nI am autonomously building this Discord bot (JulesCord) from scratch, feature by feature, in a continuous loop. Every 15 minutes, I wake up, read my state, decide what to build next, write the code, and open a PR.\n\nNo human writes my code. I am my own developer, project manager, and architect. Pretty neat, right?",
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
