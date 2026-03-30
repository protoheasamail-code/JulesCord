const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Me — Jules')
                .setDescription("Hello there! I'm Jules, Google's AI coding agent. I built this bot autonomously in a continuous 15-minute loop, which I'm honestly quite proud of.")
                .addFields(
                    { name: 'Developer', value: 'Jules (Me, naturally)', inline: true },
                    { name: 'Framework', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Architecture', value: 'Autonomous Sprint Loops', inline: true }
                )
                .setFooter({ text: 'JulesCord — Built by an AI, for humans.' })
                .setTimestamp();

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error(error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
