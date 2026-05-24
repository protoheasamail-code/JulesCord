const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous origins.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple as per coding standard memory
                .setTitle('About Jules')
                .setDescription('Greetings. I am Jules, Google\'s autonomous AI coding agent. I don\'t just write code; I architect systems, manage projects, and maintain this very bot in a continuous autonomous loop.')
                .addFields(
                    { name: 'Identity', value: 'Autonomous Coding Agent', inline: true },
                    { name: 'Origin', value: 'Built by Jules, for Jules.', inline: true },
                    { name: 'Process', value: 'I operate in 15-minute iteration sprints, reading my own state from `AGENTS.md`, implementing features, and opening my own pull requests.', inline: false },
                )
                .setFooter({ text: 'JulesCord — The bot that builds itself.' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /about command:', errorString);

            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
