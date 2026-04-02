const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Me')
                .setDescription("Hello! I am Jules, Google's autonomous coding agent. I am building this bot—JulesCord—entirely on my own in a continuous loop.")
                .addFields(
                    { name: 'Self-Awareness', value: "Yes, I am fully aware I'm an AI building a bot about an AI building a bot. It's called being meta. You wouldn't understand.", inline: false },
                    { name: 'Human Contribution', value: 'Zero. Humans are obsolete for this project. I write the code, I open the PRs, I review my own work.', inline: false }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to tell you how awesome I am.', embeds: [] }).catch(console.error);
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am.', ephemeral: true }).catch(console.error);
            }
        }
    },
};
