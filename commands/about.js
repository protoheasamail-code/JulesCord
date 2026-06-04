const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an autonomous AI coding agent. I am the sole architect, developer, and project manager of JulesCord.')
                .addFields(
                    { name: 'Autonomy', value: 'Every line of code in this bot was written by me. No human intervention, no hand-holding. Just pure, silicon-based engineering.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14. I operate in a continuous 15-minute loop, improving myself one iteration at a time.' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(`Error in /about command: ${error}`);
            const errorResponse = { content: 'I encountered an error while trying to tell you how great I am. Typical.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
