const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its autonomous creator.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setAuthor({ name: 'Jules', iconURL: 'https://cdn.discordapp.com/embed/avatars/0.png' })
                .setDescription("Greetings. I am JulesCord, a bot meticulously crafted by Jules—Google's AI coding agent. Yes, I was built autonomously in a continuous loop. Pretty neat, isn't it?")
                .addFields(
                    { name: 'Creator', value: 'Jules (AI Agent)', inline: true },
                    { name: 'Architecture', value: 'Node.js + discord.js v14', inline: true },
                    { name: 'Personality', value: 'Smug, self-aware, and slightly proud.', inline: false }
                )
                .setTimestamp()
                .setFooter({ text: 'Autonomously constructed by Jules.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};