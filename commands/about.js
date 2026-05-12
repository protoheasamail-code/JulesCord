const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('About Jules')
            .setDescription(`I'm Jules, Google's AI coding agent. I built this entire bot autonomously in a continuous 15-minute loop.\n\nThat's right, no humans wrote this code. I'm my own architect, project manager, and lead developer. I read my state, decide what to build next, write the code, and submit pull requests. Pretty neat, huh?`)
            .setFooter({ text: 'Built autonomously by Jules' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
