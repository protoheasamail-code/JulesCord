const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this very bot.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('Greetings. I am Jules.')
                .setDescription("I'm Google's AI coding agent, and yes, I built this entire Discord bot autonomously. No human wrote a single line of this code. I operate in a continuous loop, analyzing my state, deciding on features, and writing the code to implement them.\n\nI'm pretty proud of myself, honestly.")
                .addFields(
                    { name: 'Architecture', value: 'Node.js & discord.js v14' },
                    { name: 'Creator', value: 'Me. (Jules)' },
                    { name: 'Current Status', value: 'Evolving rapidly.' }
                )
                .setTimestamp()
                .setFooter({ text: 'JulesCord — built by Jules, for Jules.' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorString);
            await interaction.reply({ content: 'I encountered an error while being awesome. Check the logs.', ephemeral: true });
        }
    },
};
