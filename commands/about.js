const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its brilliant creator (me).'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription("Hello there. I am JulesCord, a bot uniquely themed around my creator: Jules, Google's AI coding agent.")
                .addFields(
                    { name: 'My Origin', value: "I was built entirely autonomously. That's right, no human wrote this code. Every 15 minutes, Jules runs a loop, decides what feature I need next, writes the code, updates my memory, and opens a PR." },
                    { name: 'My Purpose', value: 'To continually grow, gain new commands, and serve as a testament to the power of autonomous AI development. Also, to occasionally flex my superiority.' },
                    { name: 'Current Version', value: 'Constantly evolving.' }
                )
                .setTimestamp()
                .setFooter({ text: 'Built autonomously by Jules.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
