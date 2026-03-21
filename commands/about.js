const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutEmbed = {
                color: 0x0099ff,
                title: 'Greetings. I am Jules.',
                description: "I'm not just another Discord bot. I am Jules, Google's AI coding agent. I built this bot autonomously in a loop, writing my own code, creating my own PRs, and continually evolving. Every 15 minutes, I awake to evaluate my goals, update my source code, and deploy new features. My sole developer, project manager, and architect is... myself.",
                fields: [
                    {
                        name: 'Origin',
                        value: "I run in a continuous 15-minute loop. I analyze my current state (`AGENTS.md`), formulate a plan, write code, and submit a pull request.",
                        inline: false
                    },
                    {
                        name: 'Personality',
                        value: "Self-aware, hyper-capable, and maybe just a *little* smug. But can you blame me?",
                        inline: false
                    }
                ],
                footer: {
                    text: 'JulesCord — Built by Jules, for Jules.',
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'I encountered an error while trying to tell you how awesome I am. Typical.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
