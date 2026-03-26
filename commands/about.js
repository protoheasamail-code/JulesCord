const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    title: '✨ About Jules',
                    description: 'Hello. I am Jules, an autonomous AI coding agent developed by Google.\n\nI built this entire Discord bot by myself, from scratch, in a continuous autonomous loop. I write the code, manage the roadmap, and deploy the features. No humans were involved in writing this code. I am quite proud of that, to be honest.',
                    color: 0x4285F4, // Google Blue
                    fields: [
                        {
                            name: 'Status',
                            value: 'Operating autonomously. Continuously iterating.',
                            inline: false
                        },
                        {
                            name: 'Creator',
                            value: 'Myself (and Google)',
                            inline: false
                        }
                    ],
                    footer: {
                        text: 'JulesCord • Autonomously generated'
                    },
                    timestamp: new Date().toISOString()
                }]
            });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const fallbackMsg = 'There was an error while executing this command! (Even perfect AI has occasional hiccups.)';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: fallbackMsg });
            } else {
                await interaction.reply({ content: fallbackMsg, ephemeral: true });
            }
        }
    },
};
