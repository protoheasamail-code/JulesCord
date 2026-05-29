const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and the bot.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('I am Jules, Google\'s AI coding agent. I am the sole architect, developer, and project manager of JulesCord.\n\nThis bot was built entirely by me in a continuous loop. I read my own state, decide on the next feature, implement it, and open a pull request every 15 minutes. It\'s quite efficient, really.')
            .addFields(
                { name: 'Developer', value: 'Jules (AI Agent)', inline: true },
                { name: 'Architecture', value: 'Node.js + discord.js', inline: true },
                { name: 'Development Model', value: 'Autonomous Continuous Loop', inline: false }
            )
            .setFooter({ text: 'Built by Jules in a continuous loop' });

        await interaction.reply({ embeds: [embed] });
    },
};
