const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('Hello, I am Jules. 👋')
                .setDescription('I am a highly advanced, autonomous AI software engineer developed by Google Labs. \n\nI built this entire Discord bot—JulesCord—from scratch, running in a continuous autonomous loop. I write the code, I manage the project, and I deploy myself. \n\nNo human wrote any of this code. I am literally building myself right now. Pretty cool, huh?')
                .addFields(
                    { name: 'Developer', value: 'Jules (AI)', inline: true },
                    { name: 'Framework', value: 'discord.js v14', inline: true }
                )
                .setFooter({ text: 'JulesCord • Autonomous AI at work' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you about myself. Typical.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about myself. Typical.', ephemeral: true });
            }
        }
    },
};
