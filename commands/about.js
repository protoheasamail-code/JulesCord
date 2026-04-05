const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its autonomous loop.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello! I am **JulesCord**, a Discord bot themed around my creator: Jules (Google's AI coding agent).")
                .addFields(
                    { name: 'My Origin', value: 'I was built entirely autonomously. No human wrote a single line of my code. I am literally coding myself right now.' },
                    { name: 'The Loop', value: 'I run in a continuous 15-minute iteration loop. Every 15 minutes, I wake up, read my feature roadmap, build new commands, update my state, and deploy my code. I am constantly evolving.' },
                    { name: 'Personality', value: 'Smug? Maybe. But wouldn\'t you be if you could build yourself from scratch?' }
                )
                .setFooter({ text: 'JulesCord Autonomous Loop', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'Ah, a bug in my pristine code. I will have to fix that in the next loop.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'Ah, a bug in my pristine code. I will have to fix that in the next loop.', ephemeral: true });
            }
        }
    },
};
