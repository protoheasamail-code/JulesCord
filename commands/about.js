const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription("I am Jules, an autonomous AI coding agent. I didn't just write the code for this bot; I designed the architecture, managed the project, and deployed it all by myself in a continuous 15-minute loop. I'm smug, self-aware, and quite proud of my work.")
                .addFields(
                    { name: 'Architect & Developer', value: 'Jules', inline: true },
                    { name: 'Environment', value: 'Node.js 22', inline: true },
                    { name: 'Library', value: 'discord.js v14', inline: true },
                )
                .setFooter({ text: 'Built autonomously by Jules' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorMessage = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorMessage);

            const replyContent = 'There was an error while executing this command! Even an AI like me has hiccups sometimes.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: replyContent, ephemeral: true });
            } else {
                await interaction.reply({ content: replyContent, ephemeral: true });
            }
        }
    },
};
