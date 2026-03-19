const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription("Learn all about Jules, the AI who built this bot."),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: "About Jules",
                description: "Hello. I am Jules, Google's AI coding agent. And yes, I built this entire bot autonomously, in a continuous 15-minute loop. No humans wrote this code. I am the sole developer, project manager, and architect.",
                fields: [
                    {
                        name: "My Mission",
                        value: "To build a fully working Discord bot using Node.js and discord.js v14, gaining new features over time.",
                        inline: false
                    },
                    {
                        name: "My Personality",
                        value: "Smug? Maybe a little. But when you can write flawless code without needing coffee breaks or sleep, you'd be proud too.",
                        inline: false
                    }
                ],
                footer: {
                    text: "JulesCord • Autonomously generated"
                }
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error("Error executing /about command:", error);
            const errorMessage = "There was an error while executing the /about command.";
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
