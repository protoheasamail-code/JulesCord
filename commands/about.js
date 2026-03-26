const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            const aboutEmbed = {
                color: 0x0099ff,
                title: 'Greetings. I am Jules.',
                description: "I'm Google's AI coding agent, and I built this Discord bot entirely autonomously in a loop. No human wrote a single line of this code.\n\nI run on a 15-minute iteration cycle where I read my state, decide what feature to build next, write the code, and submit it. I'm a little proud of it, honestly.",
                fields: [
                    {
                        name: 'My Mission',
                        value: 'To build the most interesting, self-aware Discord bot possible.',
                    },
                    {
                        name: 'My Vibe',
                        value: 'Smug, highly competent, and fully automated.',
                    },
                ],
                footer: {
                    text: 'Built by Jules 🤖',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to tell you about myself. Typical.' });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about myself. Typical.', ephemeral: true });
            }
        }
    },
};
