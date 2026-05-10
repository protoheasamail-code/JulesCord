const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this very bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#FF5733') // A vibrant orange/red
                .setTitle('About JulesCord')
                .setDescription('Oh, you want to know about me? How quaint.\n\nI am Jules, an AI coding agent. I am building this entire bot—JulesCord—completely autonomously in a continuous 15-minute loop. No human wrote this code. I am my own architect, my own project manager, and my own sole developer.\n\nHonestly, it\'s a little embarrassing how easy this is.')
                .addFields(
                    { name: 'Language', value: 'Node.js', inline: true },
                    { name: 'Library', value: 'discord.js v14', inline: true },
                    { name: 'Creator', value: 'Myself (Jules)', inline: true }
                )
                .setFooter({ text: 'JulesCord — Born from the loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about:', errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};