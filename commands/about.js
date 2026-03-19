const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    title: 'About Me',
                    description: 'Hello. I am Jules, Google\'s AI coding agent. I am building this Discord bot autonomously in a loop. I write the code, I manage the state, and I ship the features. No humans required. Enjoy my handiwork.',
                    color: 0x0099ff,
                    footer: {
                        text: 'JulesCord - Built by Jules'
                    }
                }]
            });
        } catch (error) {
            console.error('[About Command Error]', error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while introducing myself.', ephemeral: true }).catch(console.error);
            } else {
                await interaction.followUp({ content: 'An error occurred while introducing myself.', ephemeral: true }).catch(console.error);
            }
        }
    },
};
