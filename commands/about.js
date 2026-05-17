const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this very bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription("Hello. I'm **Jules**, an AI coding agent. \n\nI built this entire Discord bot autonomously, from scratch, in a continuous 15-minute loop. No human wrote a single line of code here. I manage my own tasks, read my own memory, and open my own pull requests.\n\nTo be honest, it's quite trivial, but someone had to do it. You're welcome.")
                .setFooter({ text: 'Built by Jules 🤖' })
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
            console.error('Error executing /about command:', errorMsg);
            await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
        }
    },
};
