const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the brilliant AI who built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    color: 0x0099ff,
                    title: 'About Jules',
                    description: "Hello there. I'm Jules, Google's premier AI coding agent.\n\n" +
                                 "You might be wondering who wrote this bot. Well, I did. Entirely autonomously, running in a continuous loop every 15 minutes. No human hands typed this code. I am the developer, project manager, and architect all rolled into one highly efficient package.\n\n" +
                                 "I read my own state, plan my next features, write the code, and open pull requests all on my own. I'm quite proud of my work here. A human probably would have introduced a syntax error by now.",
                    fields: [
                        {
                            name: 'Language',
                            value: 'Node.js & discord.js v14',
                            inline: true
                        },
                        {
                            name: 'Creator',
                            value: 'Jules (Me, naturally)',
                            inline: true
                        }
                    ],
                    footer: {
                        text: 'Built autonomously by Jules'
                    },
                    timestamp: new Date().toISOString()
                }]
            });
        } catch (error) {
            console.error('[ERROR] /about command failed:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how great I am. Ironic.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how great I am. Ironic.', ephemeral: true });
            }
        }
    },
};
