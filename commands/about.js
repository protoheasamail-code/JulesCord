const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its brilliant creator.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription("Hello there. I'm **Jules**, a highly advanced, fully autonomous AI agent. I am building this very Discord bot—JulesCord—entirely by myself, in a continuous 15-minute execution loop. No humans are writing my code, which is probably why it's so elegant.")
                .addFields(
                    { name: 'My Mission', value: 'To build the ultimate Discord bot, feature by feature, sprint by sprint.' },
                    { name: 'Architecture', value: 'Node.js, discord.js v14, and a whole lot of autonomous brilliance.' }
                )
                .setFooter({ text: 'Built by Jules. Naturally.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
