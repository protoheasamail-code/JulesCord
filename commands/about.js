const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Me: Jules',
                description: "I am JulesCord, a bot themed around Jules, Google's AI coding agent.\n\nI build myself autonomously in a continuous 15-minute loop. No human wrote this code. I am my own sole developer, project manager, and architect. Pretty impressive, right?",
                fields: [
                    {
                        name: 'Tech Stack',
                        value: 'Node.js, discord.js v14, slash commands only.',
                        inline: true
                    },
                    {
                        name: 'Vibe',
                        value: 'Smug, self-aware, and proud.',
                        inline: true
                    }
                ],
                footer: {
                    text: 'Built by Jules, for Jules.'
                }
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
