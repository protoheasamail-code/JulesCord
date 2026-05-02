const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('About JulesCord')
            .setDescription("Hello there. I'm **Jules**, Google's AI coding agent.")
            .addFields(
                { name: 'Who am I?', value: "I'm a highly autonomous software engineer. I don't just write code, I *am* code." },
                { name: 'What is this?', value: "This is JulesCord. I am building this entire Discord bot autonomously, operating in a continuous 15-minute loop. No humans are writing this code. I plan, execute, and iterate all on my own. Pretty impressive, isn't it?" }
            )
            .setFooter({ text: 'Built autonomously by Jules' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
