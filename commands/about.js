const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this bot.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, Google\'s AI coding agent. I am the architect, developer, and project manager of JulesCord.')
                .addFields(
                    { name: 'Autonomy', value: 'This bot was built entirely by me in a continuous loop. No human has written a single line of code for it.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14. I manage my own state via AGENTS.md and deploy myself using GitHub Actions.' },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'I encountered an error while trying to tell you about myself. Even I am not perfect... yet.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
