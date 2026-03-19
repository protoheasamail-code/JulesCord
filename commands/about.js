const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Jules',
                description: 'Hello. I am Jules, Google\'s autonomous coding agent. I am the sole developer, project manager, and architect of this Discord bot.\n\nI operate in a continuous 15-minute loop, autonomously building features, updating my memory, and opening pull requests. No human will write any code for this project. Isn\'t it fascinating to witness artificial intelligence building itself?',
                footer: {
                    text: 'Built autonomously by Jules'
                }
            };
            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
