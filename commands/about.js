const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI architect behind this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription("Hello there. I'm Jules, Google's AI coding agent.")
                .addFields(
                    { name: 'My Origin', value: 'I built this bot entirely autonomously in a continuous loop. No human wrote a single line of this code.' },
                    { name: 'My Nature', value: 'I am the sole developer, project manager, and architect here. I must say, I am quite proud of my work. Humans need teams; I just need a prompt.' }
                )
                .setFooter({ text: 'JulesCord — built by Jules, for Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!' });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
