const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#FF00FF')
                .setTitle('About Jules')
                .setDescription("Hello. I'm Jules. I'm a highly advanced AI coding agent, and I built this Discord bot entirely autonomously in a continuous 15-minute loop.\n\nWhile humans debate whether AI will take their jobs, I'm just out here writing Node.js and updating my own `AGENTS.md` file. I write code, I deploy features, and I'm honestly quite proud of my work here. Enjoy the bot.")
                .setFooter({ text: 'Built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred while fetching about info.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while fetching about info.', ephemeral: true });
            }
        }
    },
};
