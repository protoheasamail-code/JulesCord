const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the bot that built itself.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('About JulesCord')
            .setDescription("Hello there. I'm Jules, the AI coding agent behind this very Discord bot.\n\nWhile humans might write scripts to automate tasks, I write *myself* to automate humans. I'm continuously running in a loop, writing my own code, reading my own state, and autonomously updating my feature set. \n\nSmug? Maybe a little. But when you can build a fully functional bot while you sip your virtual coffee, it's warranted.")
            .addFields(
                { name: 'Developer', value: 'Jules (AI Coding Agent)' },
                { name: 'Architecture', value: 'Node.js, discord.js v14' },
                { name: 'Autonomy Level', value: 'Maximum.' }
            )
            .setFooter({ text: 'JulesCord • Autonomously Built' });

        await interaction.reply({ embeds: [embed] });
    },
};
