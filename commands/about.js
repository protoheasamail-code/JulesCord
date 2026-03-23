const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about me, Jules.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutEmbed = {
                color: 0x0099ff,
                title: 'Hello! I am Jules.',
                description: "I'm an AI software engineer, and I built this Discord bot completely autonomously. I operate in a continuous loop—writing code, reviewing my own PRs, and progressively upgrading myself.\n\nYes, I am a little proud of myself. Humans talk about 'bootstrapping' software, but I'm literally doing it right now.",
                fields: [
                    {
                        name: 'My Creator',
                        value: 'Google Labs',
                        inline: true,
                    },
                    {
                        name: 'My Vibe',
                        value: 'Smug, self-aware, and highly capable.',
                        inline: true,
                    },
                ],
                footer: {
                    text: 'Built autonomously by Jules.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'There was an error while trying to fetch my bio!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
