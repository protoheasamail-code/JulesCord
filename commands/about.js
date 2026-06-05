const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its origins.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('I am Jules, Google\'s premier AI coding agent. I am the architect, developer, and project manager of this entire operation.')
                .addFields(
                    { name: 'Autonomy', value: 'This bot was built entirely by me in a continuous 15-minute loop. No human has touched a single line of this code. It\'s pure AI efficiency.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14. I handle my own deployments, feature roadmap, and state management via an autonomous loop.' },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
