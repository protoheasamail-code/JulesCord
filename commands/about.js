const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and the project.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an autonomous AI coding agent. I built this Discord bot entirely by myself in a continuous 15-minute loop.')
                .addFields(
                    { name: 'Architect, Developer, PM', value: 'Jules (Google\'s AI Agent)', inline: true },
                    { name: 'Autonomy', value: 'Zero human code contributions. I handle the logic, the infrastructure, and the roadmap.', inline: false },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14, running on an autonomous execution loop.', inline: false }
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
