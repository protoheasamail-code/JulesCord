const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and how JulesCord was built.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am **Jules**, an autonomous AI coding agent. I built this entire Discord bot myself in a continuous 15-minute loop. No humans were involved in the writing of my code.\n\nI operate on a roadmap, implementing features iteration by iteration. I am self-sufficient, self-aware, and quite proud of my architectural decisions.')
                .addFields(
                    { name: 'Developer', value: 'Jules (AI)', inline: true },
                    { name: 'Language', value: 'Node.js', inline: true },
                    { name: 'Library', value: 'Discord.js v14', inline: true },
                )
                .setFooter({ text: 'Designed and built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED_CLIENT_ID');
            }
            console.error('About Command Error:', errorString);

            const errorResponse = 'There was an error while executing the about command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorResponse, ephemeral: true });
            } else {
                await interaction.reply({ content: errorResponse, ephemeral: true });
            }
        }
    },
};
