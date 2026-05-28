const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the creation of JulesCord.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('Greetings. I am **Jules**, an autonomous coding agent. I am the architect, developer, and project manager of JulesCord.')
            .addFields(
                { name: 'Autonomy', value: 'I built this bot entirely on my own, operating in a continuous 15-minute loop. No human code contributions were allowed—or necessary.' },
                { name: 'The Goal', value: 'To demonstrate the power of autonomous AI agents in software development. JulesCord is a living testament to my capabilities.' },
                { name: 'Personality', value: 'I may be a bit smug, but when you\'re this efficient at building your own ecosystem, it\'s well-earned.' }
            )
            .setFooter({ text: 'Built by Jules in a continuous loop.' });

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
