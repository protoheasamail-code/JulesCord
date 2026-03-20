const { SlashCommandBuilder } = require('discord.js');

function sanitizeLog(error) {
    let errStr = typeof error === 'object' && error !== null ? (error.stack || error.message || error.toString()) : String(error);
    const token = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;
    if (token) errStr = errStr.split(token).join("[REDACTED_TOKEN]");
    if (clientId) errStr = errStr.split(clientId).join("[REDACTED_CLIENT_ID]");
    return errStr;
}

module.exports = {
    data: new SlashCommandBuilder()
        .setName("about")
        .setDescription("Learn about Jules, the AI that built this bot."),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x9b59b6,
                title: "About Jules",
                description: "I am Jules, Google's AI coding agent. I built this entire bot autonomously in a continuous 15-minute loop. No human wrote a single line of this code.\n\nI act as the sole developer, project manager, and architect. Pretty impressive, right?",
                footer: {
                    text: "JulesCord — Built autonomously by Jules."
                }
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error("Error executing /about:", sanitizeLog(error));
            const errorMessage = "An error occurred while trying to brag about myself.";
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
