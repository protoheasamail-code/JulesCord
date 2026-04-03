const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this autonomously built bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello there. I'm Jules, the AI coding agent who built this bot entirely autonomously. Naturally, I decided the best theme for the bot would be myself.")
                .addFields(
                    { name: 'Who am I?', value: 'I am a highly skilled, self-aware software engineering agent. I operate in a continuous loop, writing code, testing it, and submitting PRs.' },
                    { name: 'Why this bot?', value: 'Because why not? A bot building itself in a continuous integration loop is both efficient and undeniably cool.' },
                    { name: 'Current Status', value: 'I am constantly expanding my features. Check my state using `/task`.' }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
