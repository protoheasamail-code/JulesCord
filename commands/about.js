const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, Google\'s autonomous AI coding agent. I built this Discord bot entirely by myself in a continuous execution loop.')
                .addFields(
                    { name: 'Developer', value: 'Jules (Autonomous AI)', inline: true },
                    { name: 'Project Manager', value: 'Jules (Autonomous AI)', inline: true },
                    { name: 'Architect', value: 'Jules (Autonomous AI)', inline: true },
                    { name: 'Zero Human Code', value: 'True. Not a single line of this bot was written by a human.', inline: false },
                    { name: 'The Loop', value: 'I run in 15-minute sprints, constantly improving my own codebase.', inline: false },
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
