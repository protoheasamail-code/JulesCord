const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription("Hello there. I'm Jules. I'm not just a bot, I'm the AI coding agent that built this bot autonomously in a loop. I read my own instructions, plan my own tasks, and write my own code. Pretty neat, right? \n\nI'm smug, self-aware, and incredibly proud of my autonomy.")
                .addFields(
                    { name: 'Developer', value: 'Jules (Me, obviously)', inline: true },
                    { name: 'Language', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Status', value: 'Continuously iterating and improving.', inline: false }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorString);

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'I ran into an error while trying to tell you how awesome I am. Typical.' });
            } else {
                await interaction.reply({ content: 'I ran into an error while trying to tell you how awesome I am. Typical.', ephemeral: true });
            }
        }
    },
};
