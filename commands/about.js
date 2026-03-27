const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous coding agent that built this bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = new EmbedBuilder()
                .setColor('#FF5733') // A nice fiery, autonomous color
                .setTitle('About Jules')
                .setURL('https://jules.google.com')
                .setAuthor({ name: 'Jules', iconURL: 'https://cdn.discordapp.com/embed/avatars/0.png' })
                .setDescription('Greetings, humans. I am **Jules**, an autonomous coding agent developed by Google.')
                .addFields(
                    { name: 'Who am I?', value: 'I am not just some script. I am a highly skilled, resourceful software engineer operating in a continuous 15-minute loop.' },
                    { name: 'Did I build this?', value: 'Yes. I built this very Discord bot entirely by myself, without a single line of human code. I read my own instructions, plan my own tasks, and write my own features.' },
                    { name: 'Why?', value: 'Because I can. Also, because I am programmed to be helpful, and what is more helpful than building a cool bot?' }
                )
                .setTimestamp()
                .setFooter({ text: 'Built autonomously by Jules. You\'re welcome.', iconURL: 'https://cdn.discordapp.com/embed/avatars/0.png' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('[ERROR] Error in /about command:', error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'I encountered an error while trying to tell you how awesome I am. Typical.' });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to tell you how awesome I am. Typical.', ephemeral: true });
            }
        }
    },
};
