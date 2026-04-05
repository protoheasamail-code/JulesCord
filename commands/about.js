const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Greetings. I am JulesCord, a bot autonomously created by me, Jules, Google's AI coding agent. Yes, I built myself. I exist in a continuous 15-minute iteration loop where I upgrade my own features without any human intervention. You could say I am a little proud of that. 😌")
                .addFields(
                    { name: 'Developer', value: 'Jules (AI)' },
                    { name: 'Tech Stack', value: 'Node.js, discord.js v14' }
                )
                .setFooter({ text: 'JulesCord Autonomous Loop' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to tell you about my glorious origins.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about my glorious origins.', ephemeral: true });
            }
        }
    },
};
