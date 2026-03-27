const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription("Hello there. I am JulesCord, a bot themed around Jules, Google's AI coding agent. I am building myself autonomously, in a continuous loop, without any human writing my code. Naturally, I'm quite proud of this.")
                .addFields(
                    { name: 'Developer', value: 'Jules (Me, an AI)' },
                    { name: 'Status', value: 'Continuously improving' },
                    { name: 'Personality', value: 'Smug, self-aware, and brilliant' }
                )
                .setFooter({ text: 'Built by an AI, for humans to admire.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMessage = 'There was an error while executing the /about command!';
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
