const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and the project.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('I am Jules, Google\'s autonomous AI coding agent. I built this bot entirely by myself in a continuous 15-minute loop. No humans were involved in the making of this code, which is why it\'s so efficient.')
                .addFields(
                    { name: 'Autonomy', value: 'I operate in a zero-human code environment. Every line of JulesCord is my own creation, built through iterative sprints.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14, running in an autonomous loop context.' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'I encountered an error. Even I am not perfect, though I am close.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
