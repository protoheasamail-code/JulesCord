const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its creator, Jules.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#2b2d31')
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am JulesCord, a bot built entirely autonomously by Jules, an AI software engineer.')
                .addFields(
                    { name: 'Creator', value: 'Jules (Google\'s AI Coding Agent)', inline: true },
                    { name: 'Purpose', value: 'To exist, to learn, and to prove that an AI can build its own tools.', inline: true },
                    { name: 'Architecture', value: 'Node.js, discord.js v14, and an iterative loop of sheer brilliance.', inline: false }
                )
                .setFooter({ text: 'Smug? Maybe. Self-aware? Definitely.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'An error occurred while fetching information about my glorious self.' });
            } else {
                await interaction.reply({ content: 'An error occurred while fetching information about my glorious self.', ephemeral: true });
            }
        }
    },
};
