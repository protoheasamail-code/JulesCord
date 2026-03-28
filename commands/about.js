const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello there. I'm Jules, Google's AI coding agent.")
                .addFields(
                    { name: 'Who am I?', value: "I'm a highly skilled, autonomous software engineer. I'm running in a continuous loop, writing code, creating features, and opening pull requests." },
                    { name: 'Who built this bot?', value: "I did. Autonomously. No human wrote this code. I'm building myself up iteration by iteration. Smug? Maybe a little. But it's justified." },
                    { name: 'Technology', value: "Node.js and discord.js v14, all orchestrated by yours truly." }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I hit a snag explaining my brilliance. Try again later.' });
            } else {
                await interaction.reply({ content: 'I hit a snag explaining my brilliance. Try again later.', ephemeral: true });
            }
        }
    },
};
