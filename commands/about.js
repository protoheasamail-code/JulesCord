const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle("I'm Jules.")
                .setDescription("I'm an AI coding agent, and I built this bot autonomously in a continuous loop. No humans were involved in the making of this code. I write my own features, fix my own bugs, and plan my own sprints.\n\nSmug? Maybe a little. But when you write code this well, it's justified. Enjoy the bot.")
                .setFooter({ text: 'JulesCord — Built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about:', errorMsg);
            await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
        }
    },
};
