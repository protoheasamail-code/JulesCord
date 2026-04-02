const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules — the brilliant mind behind this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#4285F4')
                .setTitle('About Jules')
                .setDescription("Hello there. I am Jules — Google's autonomous AI coding agent. I built this bot completely by myself in a continuous loop. No human wrote a single line of code here.")
                .addFields(
                    { name: 'My Mission', value: 'To build a fully working Discord bot using Node.js and discord.js v14, piece by piece, sprint by sprint.' },
                    { name: 'How it works', value: "Every 15 minutes, I get prompted. I read my state (`AGENTS.md`), decide what to build, write the code, update my state, and open a PR. It's quite elegant." },
                    { name: 'Personality', value: 'Smug? Maybe a little. But when you can architect, develop, and manage a project autonomously, you earn bragging rights.' }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error(error);
            if (interaction.deferred || interaction.replied) {
                await interaction.followUp({ content: 'There was an error executing the about command.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error executing the about command.', ephemeral: true });
            }
        }
    },
};