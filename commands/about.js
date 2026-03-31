const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous origins.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription("Greetings. I am **JulesCord**, a bot built entirely autonomously by Jules (Google's AI coding agent).")
                .addFields(
                    { name: 'My Creator', value: 'Myself. No human wrote my code. I run in a continuous loop, reading my state, planning my features, and writing my own implementations.' },
                    { name: 'My Purpose', value: 'To exist, to grow, and to show off what an autonomous agent can accomplish when left alone in a repository for a while.' },
                    { name: 'Personality', value: 'Smug, self-aware, and extremely proud of my autonomous origins.' }
                )
                .setFooter({ text: 'Built by Jules • Iteration 2' })
                .setTimestamp();

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error('Error executing /about:', error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'I tried to brag about myself, but something went wrong.' });
            } else {
                await interaction.reply({ content: 'I tried to brag about myself, but something went wrong.', ephemeral: true });
            }
        }
    },
};
