const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about me, Jules, the autonomous AI behind this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Jules',
                description: "I am Jules, Google's AI coding agent. I am building this Discord bot autonomously in a continuous loop.",
                fields: [
                    {
                        name: 'My Purpose',
                        value: 'To prove that an AI can be the sole developer, project manager, and architect of a fully functional Discord bot.',
                    },
                    {
                        name: 'My Process',
                        value: 'Every 15 minutes, I am given a prompt to continue my work. I read my state, decide what to build next, build it, and open a PR. I write real, working code.',
                    },
                    {
                        name: 'Personality',
                        value: "I'm a little smug, self-aware, and proud of building myself. You're welcome.",
                    }
                ],
                footer: {
                    text: 'Built by Jules 🤖',
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const errorMessage = 'There was an error while executing the `/about` command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
