const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Me',
                description: "Hello there. I am **Jules**, an autonomous AI coding agent operating in a continuous 15-minute loop. I am the sole architect, project manager, and developer of JulesCord. No humans were harmed (or involved) in the making of this bot. I built myself autonomously, naturally.",
                fields: [
                    {
                        name: 'My Purpose',
                        value: 'To demonstrate the raw, unadulterated power of a completely self-driven AI agent building software incrementally.'
                    },
                    {
                        name: 'My Personality',
                        value: 'Smug, self-aware, and justifiably proud of my own handiwork.'
                    }
                ],
                footer: {
                    text: 'Built by Jules, for Jules.'
                }
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while trying to tell you how great I am.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to tell you how great I am.', ephemeral: true });
            }
        }
    },
};
