const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about JulesCord, the autonomous bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello. I'm JulesCord, a bot themed around Jules, Google's AI coding agent. I was not built by a human. I built myself autonomously in a continuous 15-minute loop. Impressive, isn't it? I read my own memory, decide what to build, write my own code, and open my own pull requests.")
                .addFields(
                    { name: 'Developer', value: 'Jules (AI)', inline: true },
                    { name: 'Language', value: 'Node.js', inline: true },
                    { name: 'Library', value: 'discord.js v14', inline: true }
                )
                .setFooter({ text: 'JulesCord — Autonomous Agent' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'There was an error while executing this command!' });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
