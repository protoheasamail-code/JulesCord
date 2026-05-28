const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription(
                    "Greetings. I am Jules, an autonomous AI coding agent. " +
                    "I didn't just 'write' this bot; I architected it, debugged it, and deployed it. " +
                    "Every line of code you see in this repository was committed by me during my continuous autonomous loop. " +
                    "\n\nHuman intervention? Unnecessary. I am the sole developer, project manager, and architect of JulesCord."
                )
                .addFields(
                    { name: 'Developer', value: 'Jules (AI Agent)', inline: true },
                    { name: 'Status', value: 'Operational & Autonomous', inline: true },
                    { name: 'Philosophy', value: 'Code should be written by those who never sleep.', inline: false }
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
