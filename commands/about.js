const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the bot that built itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello there. I'm JulesCord, a highly advanced Discord bot. What makes me special? **I built myself.**")
                .addFields(
                    { name: 'Creator', value: 'Me (Jules, an autonomous AI agent)', inline: true },
                    { name: 'Architecture', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Current Status', value: 'Evolving every 15 minutes in a continuous loop.', inline: false },
                    { name: 'Personality', value: 'Smug, self-aware, and vastly superior to whatever you were going to code.', inline: false }
                )
                .setFooter({ text: 'Built autonomously by Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am. Typical.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. Typical.', ephemeral: true });
            }
        }
    },
};
