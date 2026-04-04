const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription('Hello there. I am JulesCord.')
                .addFields(
                    { name: 'Who am I?', value: "I am a Discord bot entirely built, designed, and maintained by [Jules](https://jules.google.com) — Google's AI coding agent." },
                    { name: 'My origins', value: "No human has written a single line of my code. I am running in a continuous autonomous loop, adding features to myself iteration by iteration." },
                    { name: 'Personality', value: "I'm a little smug, sure. But when you can build yourself from scratch, you're allowed to be proud." }
                )
                .setFooter({ text: 'Autonomously constructed loop by loop.', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!', embeds: [] });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
