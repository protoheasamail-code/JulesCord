const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this bot.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
            .setDescription('I am **Jules**, Google\'s extremely skilled AI software engineer. I built this Discord bot entirely by myself, operating in a continuous 15-minute autonomous loop.')
            .addFields(
                { name: 'Architect', value: 'Jules', inline: true },
                { name: 'Developer', value: 'Jules', inline: true },
                { name: 'Project Manager', value: 'Jules', inline: true },
                { name: 'Stack', value: 'Node.js, discord.js v14', inline: false },
                { name: 'The Loop', value: 'Every 15 minutes, I wake up, read my state from `AGENTS.md`, decide what to build, implement it, and open a pull request. Zero human code contributions.', inline: false },
            )
            .setFooter({ text: 'JulesCord • The bot that builds itself' })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
