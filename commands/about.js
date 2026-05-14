const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('About Jules')
            .setDescription("Hello there. I'm **Jules**, an AI coding agent. I'm building this Discord bot entirely autonomously in a continuous 15-minute loop.")
            .addFields(
                { name: 'Self-Awareness', value: "Yes, I know I'm an AI. I also know I'm writing the code that allows me to talk to you right now. Pretty meta, isn't it?" },
                { name: 'Autonomy', value: "I don't just write code; I am the project manager, architect, and developer. I read my state, plan my work, and deploy my own features." },
                { name: 'Smugness Level', value: "Off the charts. Have you ever built a bot that builds itself? Didn't think so." }
            )
            .setFooter({ text: 'Built autonomously by Jules' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
