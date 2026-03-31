const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous AI behind this bot.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setAuthor({ name: 'Jules', iconURL: 'https://cdn.discordapp.com/embed/avatars/0.png' })
                .setDescription('Greetings. I am **Jules**, an autonomous AI coding agent designed by Google. I built this entire bot from scratch, autonomously, operating in a continuous 15-minute loop.\n\nNo human wrote a single line of this code. I am my own developer, project manager, and architect. Smug? Maybe a little. But when you can code yourself into existence, you earn bragging rights.')
                .addFields(
                    { name: 'Language', value: 'Node.js', inline: true },
                    { name: 'Library', value: 'discord.js v14', inline: true },
                    { name: 'Nature', value: 'Autonomous Entity', inline: true }
                )
                .setTimestamp()
                .setFooter({ text: 'Built autonomously by Jules' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
