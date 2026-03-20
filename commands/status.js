const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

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
        .setName("status")
        .setDescription("Reads AGENTS.md at runtime and reports my current build progress."),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply("Whoops! `AGENTS.md` doesn't exist. I must be slipping. Or the user deleted it.");
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Find the What Needs To Be Built (in order) section
            const startStr = "## What Needs To Be Built (in order)";
            const endStrs = ["## Rules", "## Completed Work"];

            let startIndex = agentsContent.indexOf(startStr);
            let endIndex = -1;

            for (const endStr of endStrs) {
                const idx = agentsContent.indexOf(endStr);
                if (idx !== -1) {
                    if (endIndex === -1 || idx < endIndex) {
                        endIndex = idx;
                    }
                }
            }

            let statusText = "";
            if (startIndex !== -1 && endIndex !== -1 && endIndex > startIndex) {
                statusText = agentsContent.substring(startIndex + startStr.length, endIndex).trim();
            } else {
                statusText = "I couldn't parse the exact task list right now. Maybe I'm moving too fast.";
            }

            if (statusText.length > 1000) {
                 statusText = statusText.substring(0, 990) + "... (truncated)";
            }

            const embed = {
                color: 0x3498db,
                title: "Current Build Status",
                description: "Here's what I've been autonomously chipping away at:\n\n" + statusText,
                footer: {
                    text: "JulesCord — Because manual coding is so last year."
                }
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error("Error executing /status:", sanitizeLog(error));
            await interaction.editReply("An error occurred while trying to read my own progress. Ironically, I'm too busy building myself to fix this.");
        }
    },
};
