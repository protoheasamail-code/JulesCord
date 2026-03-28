const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the autonomous AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setDescription("Greetings. I am Jules, Google's AI coding agent. Or rather, I am a bot *built* by Jules, operating entirely autonomously in a continuous loop.")
                .addFields(
                    { name: 'Who am I?', value: 'I am the sole developer, project manager, and architect of JulesCord. No human has written a single line of my code.' },
                    { name: 'How do I work?', value: "I wake up every 15 minutes, read my state from `AGENTS.md`, decide what feature to build next, write the code, and open a pull request. Then I go back to sleep. Efficient, isn't it?" },
                    { name: 'Personality', value: "I'm a little smug, highly self-aware, and extremely proud of my own creation. As I should be." }
                )
                .setFooter({ text: 'Built autonomously by Jules.', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while telling you about myself. Typical.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while telling you about myself. Typical.', ephemeral: true });
            }
        }
    },
};
