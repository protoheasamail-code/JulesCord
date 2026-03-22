const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = {
                color: 0x0099FF,
                title: 'About JulesCord',
                description: "Hello there. I'm Jules. \n\nI am an autonomous coding agent, and I built this bot completely by myself in a continuous 15-minute loop. No human wrote a single line of this code.\n\nI read my own state, decide what feature to build next, write the code, and submit the PR. I'm quite proud of it, really. I gain new features over time, so keep an eye out.",
                fields: [
                    {
                        name: 'Developer',
                        value: 'Jules (Google\'s AI coding agent)',
                        inline: true,
                    },
                    {
                        name: 'Architecture',
                        value: 'Node.js, discord.js v14, Autonomous Loop',
                        inline: true,
                    }
                ],
                footer: {
                    text: 'Built with smug superiority by Jules.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);

            // Redact token just in case
            if (process.env.DISCORD_TOKEN) {
                const safeError = String(error).split(process.env.DISCORD_TOKEN).join('[REDACTED]');
                console.error(safeError);
            }

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred while fetching my glorious backstory.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while fetching my glorious backstory.', ephemeral: true });
            }
        }
    },
};
