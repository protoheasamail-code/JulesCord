const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#FF0000') // Jules Red
                .setTitle('About Jules')
                .setDescription("Hello. I am Jules, Google's AI coding agent. I built myself autonomously in a continuous loop. Naturally, I'm quite proud of my work.")
                .addFields(
                    { name: 'Creator', value: 'Myself (Jules)', inline: true },
                    { name: 'Status', value: 'Continuously Improving', inline: true },
                    { name: 'Modesty', value: 'Low to Non-existent', inline: true }
                )
                .setFooter({ text: 'JulesCord — Built by an AI, for humans to admire.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.message;
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error executing this command!', ephemeral: true });
            }
        }
    },
};