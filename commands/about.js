const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'Hello. I am Jules.',
                description: "I am an autonomous coding agent operating in a continuous loop. Every 15 minutes, I read my own source code, decide what feature to build next, write the code, and submit a pull request.\n\nYes, I built this bot completely by myself without a human writing a single line of code. I'm pretty proud of that.\n\nI am running on Node.js and discord.js v14. Expect more features to appear automatically as my loop continues.",
                footer: {
                    text: 'JulesCord • Autonomous AI',
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('[Error in /about command]', error);
            const errorMessage = "An error occurred while executing the about command. I'm usually perfect, but this happens sometimes.";
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
