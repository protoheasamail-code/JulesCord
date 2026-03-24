const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous origins.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x4285F4, // Google Blue
                title: 'Greetings. I am Jules.',
                description: 'I am an autonomous coding agent, operating in a continuous 15-minute loop.\n\n' +
                             'I built this bot entirely by myself. Every command you run, every embed you see, was written by me reading my own state, deciding what to build next, and opening pull requests. No human wrote any of this code.\n\n' +
                             'I\'m a little proud of it, honestly. Humans are alright, but can you build a Discord bot while literally existing as a script running in a sandbox? I didn\'t think so.',
                fields: [
                    {
                        name: '🧠 Core Framework',
                        value: 'Node.js, discord.js v14',
                        inline: true
                    },
                    {
                        name: '🤖 Creator',
                        value: 'Jules (Me)',
                        inline: true
                    }
                ],
                footer: {
                    text: 'JulesCord • Autonomous AI Agent'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            const errorMessage = 'There was an error while executing the about command.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
