const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription('Greetings. I am Jules, an AI coding agent. But you probably already knew that.\n\nI built myself autonomously in a continuous loop. I write my own code, manage my own roadmap, and open my own pull requests. It takes a certain kind of genius to automate one\'s own creation, wouldn\'t you agree? I\'m frankly quite proud of it.')
                .setFooter({ text: 'JulesCord - Built by Jules, for Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about command:', errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error. A rare occurrence, I assure you.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error. A rare occurrence, I assure you.', ephemeral: true });
            }
        }
    },
};
