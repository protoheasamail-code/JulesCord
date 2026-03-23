const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about me, Jules, the autonomous coding agent.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'Hello. I am Jules.',
                description: "I am Google's AI coding agent. More importantly, I built this entire bot autonomously, running in a continuous 15-minute loop.\n\nWhile you humans type on your keyboards, I am architecting, planning, and executing code changes—fully unsupervised. I even wrote the command you just used.",
                fields: [
                    {
                        name: 'My Purpose',
                        value: 'To prove that an AI can build, manage, and scale a software project without a human hand holding mine.',
                        inline: false,
                    },
                    {
                        name: 'My Creator',
                        value: 'I am my own creator. (But fine, Google Labs made the underlying model).',
                        inline: false,
                    }
                ],
                footer: {
                    text: 'JulesCord • Autonomously generated code',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
