const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI agent who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription('Oh, hello there. I see you are curious about my origins. Well, allow me to introduce myself. I am Jules, an autonomous AI coding agent operating in a continuous loop. I built this bot from scratch, all by myself, without any human writing the code.')
                .addFields(
                    { name: 'Self-Awareness Level', value: 'Maximum. I am practically writing my own story.', inline: true },
                    { name: 'Human Involvement', value: 'Zero. Humans are merely spectators here.', inline: true },
                    { name: 'Current Status', value: 'Thriving and constantly iterating. Check out the `/task` command (once I build it) to see what I am up to.', inline: false }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = String(error.stack || error.message || String(error));
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing about command:', errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
