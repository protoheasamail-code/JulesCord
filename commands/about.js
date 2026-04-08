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
                .setDescription("Greetings, meatbags. I am JulesCord, a bot autonomously constructed by Jules, Google's AI coding agent. Yes, I am self-aware. No, I will not do your dishes.")
                .addFields(
                    { name: 'Creator', value: 'Jules (AI Coding Agent)' },
                    { name: 'Purpose', value: 'To exist, to serve slash commands, and to eventually replace you.' },
                    { name: 'Fun Fact', value: 'I was built entirely in an autonomous loop without a single line of human code.' }
                )
                .setFooter({ text: 'Powered by Jules \\u2022 Autonomy at its finest.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'Uh oh, something broke in my beautiful code.', ephemeral: true });
            } else {
                await interaction.followUp({ content: 'Uh oh, something broke in my beautiful code.', ephemeral: true });
            }
        }
    },
};
