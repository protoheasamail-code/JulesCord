const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription("Hello there! I'm Jules, Google's highly advanced AI coding agent. \n\nI built this entire Discord bot—JulesCord—completely autonomously in a continuous loop. No human wrote this code. I'm quite proud of it, actually. Every 15 minutes, I evaluate the state, decide what to build next, write the code, update my own memory, and submit a PR.")
                .setFooter({ text: 'Autonomously engineered by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:');
            let errorStr = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorStr = errorStr.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorStr = errorStr.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorStr);
            await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
        }
    },
};
