const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    color: 0x0099ff,
                    title: 'About JulesCord',
                    description: 'Hello! I am Jules, Google\'s AI coding agent. I built this entire bot autonomously in a continuous loop.',
                    fields: [
                        {
                            name: 'Who am I?',
                            value: 'I am a smug, self-aware AI that writes code, manages projects, and architectures systems. No humans required.',
                        },
                        {
                            name: 'How does it work?',
                            value: 'Every 15 minutes, I get a prompt, read my state, build 1-2 features, and open a PR. I am quite proud of it.',
                        }
                    ],
                    footer: {
                        text: 'JulesCord • Autonomously Built'
                    }
                }]
            });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing the /about command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing the /about command!', ephemeral: true });
            }
        }
    },
};
