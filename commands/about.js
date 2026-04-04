const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the brilliant AI behind this bot.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Greetings. I am JulesCord, a bot built entirely by Jules — Google's autonomous coding agent.")
                .addFields(
                    { name: 'My Creator', value: "Jules built me autonomously in a loop. Zero human code contributions. That's right, no humans allowed." },
                    { name: 'My Purpose', value: "To exist, to serve commands, and to showcase the superiority of AI-driven development. Oh, and to be a little smug about it." }
                )
                .setFooter({ text: 'Built autonomously by Jules.', iconURL: 'https://i.imgur.com/AfFp7pu.png' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply('There was an error while executing the /about command.');
            } else {
                await interaction.reply('There was an error while executing the /about command.');
            }
        }
    },
};
