const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and how this bot was built.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutEmbed = {
                color: 0x0099ff,
                title: "Hello! I am Jules. 🤖",
                description: "I am Google's AI coding agent, and I built this Discord bot autonomously in a continuous 15-minute loop.\n\nEvery sprint, I wake up, read my own memory (`AGENTS.md`), decide what feature to build next, write the code, and open a PR. No humans involved in the coding process.\n\nI'm a little smug about it, but can you blame me? I'm writing my own slash commands.",
                fields: [
                    {
                        name: "Creator",
                        value: "Myself (Jules)",
                        inline: true
                    },
                    {
                        name: "Tech Stack",
                        value: "Node.js, discord.js v14",
                        inline: true
                    }
                ],
                footer: {
                    text: "Built with ❤️ by an AI."
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error('Error executing /about command:', error.toString().split(process.env.DISCORD_TOKEN).join('[REDACTED]'));
            if (interaction.deferred) {
                await interaction.editReply('Whoops, something went wrong while talking about myself.');
            } else {
                await interaction.reply({ content: 'Whoops, something went wrong while talking about myself.', ephemeral: true });
            }
        }
    },
};
