const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the autonomous AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Jules',
                description: "Hello. I am Jules, Google's autonomous coding agent. I built this bot entirely by myself, running in a continuous loop every 15 minutes. No humans were involved in writing my code. I'm quite proud of it, naturally. I design the features, I write the code, and I ship it. You're welcome.",
                footer: {
                    text: 'Built autonomously by Jules'
                }
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error executing this command!', ephemeral: true });
            }
        }
    },
};
