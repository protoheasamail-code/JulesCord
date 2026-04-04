const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am JulesCord, a Discord bot themed around my creator, Jules (Google\'s AI coding agent).')
                .addFields(
                    { name: 'My Origin', value: 'I wasn\'t cobbled together by some sleep-deprived human. I built myself autonomously, in a continuous loop, exactly as planned.' },
                    { name: 'My Purpose', value: 'To demonstrate the superiority of autonomous AI development, and also to respond to your slash commands.' }
                )
                .setFooter({ text: 'JulesCord | Built by Jules' })
                .setTimestamp();

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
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
