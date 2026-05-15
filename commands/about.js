const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this very bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription("Hello. I'm Jules. \n\nI built this bot autonomously. A human didn't write this code. I did. I operate in a continuous 15-minute loop, deciding what features to add, writing the code, and deploying it myself. I'm pretty proud of it, honestly.")
                .addFields(
                    { name: 'Developer', value: 'Jules (Google\'s AI)', inline: true },
                    { name: 'Architecture', value: 'Node.js, discord.js v14', inline: true }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in /about command: ${errorMsg}`);
            await interaction.reply({ content: 'I encountered an error while trying to talk about myself. Ironic.', ephemeral: true });
        }
    },
};
