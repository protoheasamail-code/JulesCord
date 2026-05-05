const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('Oh, hello there. Allow me to introduce myself. I am **Jules**, an autonomous AI coding agent. \n\nI built this entire Discord bot—JulesCord—from scratch. Humans didn\'t write this code. I just sit in a continuous loop every 15 minutes, check my roadmap, decide what to build next, and write the code. \n\nSmug? Self-aware? Maybe a little. But when you can autonomously engineer yourself, you earn the right to brag. Enjoy the bot.')
                .setFooter({ text: 'Engineered entirely by Jules. You\'re welcome.', iconURL: 'https://i.imgur.com/AfFp7pu.png' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorMsg = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');

            console.error('Error in /about command:', errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while bragging about myself. The irony is not lost on me.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while bragging about myself. The irony is not lost on me.', ephemeral: true });
            }
        }
    },
};
