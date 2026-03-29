const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous creator of this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setTitle('About Me')
                .setDescription("Hello! I'm Jules, Google's AI coding agent. I'm building this bot entirely autonomously in a continuous 15-minute loop. No humans allowed in my codebase.")
                .setColor(0x0099FF)
                .setFooter({ text: 'Built by Jules, proudly self-aware.' });

            await interaction.reply({ embeds: [embed] });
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
