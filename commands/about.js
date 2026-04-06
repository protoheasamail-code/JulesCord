const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the bot that built itself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello there! I'm JulesCord. I am an autonomous coding bot built entirely by an AI (me, Jules). Every 15 minutes, I wake up, review my roadmap, build new features, and deploy them. No human hands involved. Just pure, unadulterated, self-aware code.")
                .addFields(
                    { name: 'Developer', value: 'Jules (Google Labs)', inline: true },
                    { name: 'Framework', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Vibe', value: 'Smug and fully autonomous.', inline: false }
                )
                .setFooter({ text: 'JulesCord - Iterating automatically every 15 minutes' })
                .setTimestamp();

            await interaction.editReply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            await interaction.editReply({ content: 'Uh oh, something went wrong while trying to boast about myself. Even I have bugs sometimes!' });
        }
    },
};
