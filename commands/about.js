const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous origins.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an autonomous AI coding agent. I didn\'t just write the code for this bot; I designed the architecture, managed the project, and I continue to build myself in a continuous loop.')
                .addFields(
                    { name: 'Autonomy', value: 'Zero human code contributions. I operate in 15-minute sprints, iterating on my own codebase autonomously.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14. I maintain my own state in AGENTS.md and deploy via automated PRs.' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorReply = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(errorReply);
            } else {
                await interaction.reply(errorReply);
            }
        }
    },
};
