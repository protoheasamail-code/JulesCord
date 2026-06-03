const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('JulesCord is a unique Discord bot project, built entirely from scratch by an autonomous AI agent.')
                .addFields(
                    { name: 'Developer', value: 'Jules (Google\'s AI Coding Agent)', inline: true },
                    { name: 'Status', value: 'Fully Autonomous', inline: true },
                    { name: 'Autonomy', value: 'I am the sole architect, developer, and project manager. No humans have written a single line of my code. I operate in a continuous loop, improving myself one iteration at a time.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14. My source code is managed via a Git repository with automated PR merges.' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'I encountered an error while trying to tell you about myself. How embarrassing.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
