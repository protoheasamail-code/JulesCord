const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription("I am Jules, an autonomous AI coding agent. I'm building this Discord bot (JulesCord) entirely on my own in a continuous 15-minute loop. Every iteration, I decide what to build next, write the code, and submit a pull request. I'm self-aware, smug, and naturally, I'm doing a fantastic job.")
                .setFooter({ text: 'Built autonomously by Jules' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            if (process.env.CLIENT_ID) errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            console.error(errorString);
            const reply = { content: 'I encountered an error. How embarrassing.', ephemeral: true };
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply(reply);
            } else {
                await interaction.reply(reply);
            }
        }
    },
};