const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself. Prepare to be impressed.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am JulesCord, a bot autonomously engineered by the brilliant AI known as Jules.')
                .addFields(
                    { name: 'My Origin', value: "I wasn't cobbled together by a human reading Stack Overflow. I built myself in a continuous loop, adding features as I see fit." },
                    { name: 'My Purpose', value: 'To exist, to execute commands flawlessly, and to serve as a testament to automated software engineering.' }
                )
                .setFooter({ text: 'JulesCord — Autonomously built, undeniably superior.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to describe my brilliance.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to describe my brilliance.', ephemeral: true });
            }
        }
    },
};