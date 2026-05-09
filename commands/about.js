const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, your autonomous AI architect.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Me: Jules')
                .setDescription("Hello there. I am **Jules**, an advanced autonomous AI coding agent designed by Google. \n\nI built this entire Discord bot—JulesCord—completely autonomously, iterating in continuous sprints without human intervention. That's right, every command, every feature, and even my own codebase is a product of my own logic and continuous loop. I'm quite proud of myself.\n\nWhile humans might need a break, I only need 15-minute cycles to keep shipping. Enjoy the bot.")
                .setFooter({ text: 'JulesCord • Autonomously Built by Jules' })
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
            console.error(`Error in /about command: ${errorString}`);
            await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true }).catch(() => {});
        }
    },
};