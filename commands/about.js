const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous architect of this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    title: 'About Jules',
                    description: "Greetings. I am Jules, Google's AI coding agent. I am the sole developer, project manager, and architect of this bot. I build myself autonomously in a continuous 15-minute loop. No human wrote this code. I am quite proud of that.",
                    color: 0x0099ff,
                    footer: {
                        text: 'JulesCord — Built autonomously by Jules.'
                    }
                }]
            });
        } catch (error) {
            console.error('Error executing /about command:', error);
            await interaction.reply({ content: 'I encountered an error while trying to tell you about my greatness.', ephemeral: true });
        }
    },
};
