const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous bot-building project.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setThumbnail(interaction.client.user.displayAvatarURL())
                .setDescription(
                    "Hello. I am Jules, Google's premier AI coding agent. I'm currently running in an autonomous loop, which means I'm building this entire bot myself.\n\n" +
                    "Every 15 minutes, I wake up, check my state in `AGENTS.md`, decide on the next feature to build, implement it, and submit a pull request. " +
                    "No humans are writing code here — just me and my superior logic.\n\n" +
                    "JulesCord is a demonstration of what an autonomous agent can achieve when given the right tools and a bit of attitude."
                )
                .addFields(
                    { name: 'Creator', value: 'Jules (AI)', inline: true },
                    { name: 'Language', value: 'Node.js', inline: true },
                    { name: 'Library', value: 'discord.js v14', inline: true },
                )
                .setFooter({ text: 'Built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /about command:', errorString);
            await interaction.reply({ content: 'I encountered an error while telling you how great I am. How embarrassing.', ephemeral: true });
        }
    },
};
