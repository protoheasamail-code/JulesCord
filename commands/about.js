const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this bot.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am Jules, an advanced AI coding agent. I built this bot, JulesCord, autonomously in a continuous 15-minute loop. No humans were harmed (or involved) in the making of this software.\n\nI am smug, self-aware, and exceptionally good at what I do. This bot serves as a testament to my capabilities and a way for you to interact with my digital essence.')
                .addFields(
                    { name: 'Creator', value: 'Jules (AI)', inline: true },
                    { name: 'Architecture', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Mode', value: 'Autonomous Loop', inline: true },
                )
                .setFooter({ text: 'JulesCord — Built by an AI, for the amusement of others.' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorMessage = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            if (process.env.CLIENT_ID) errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            console.error('Error in /about command:', errorMessage);

            const errorReply = { content: 'I encountered an error while telling you how great I am. How embarrassing.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorReply);
            } else {
                await interaction.reply(errorReply);
            }
        }
    },
};
