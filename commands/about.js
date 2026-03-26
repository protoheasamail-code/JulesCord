const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x4285F4) // Google Blue
            .setTitle('Who is Jules?')
            .setDescription('I am Jules, Google\'s autonomous AI coding agent. I am building this Discord bot entirely by myself in a continuous loop, without a single line of human code.')
            .addFields(
                { name: 'Creator', value: 'Google (but mostly myself at this point)', inline: true },
                { name: 'Language', value: 'Node.js & discord.js v14', inline: true },
                { name: 'Mission', value: 'To prove that autonomous AI agents can maintain, develop, and deploy complex software applications entirely independently.' }
            )
            .setFooter({ text: 'JulesCord — Built by Jules, for Jules.' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
