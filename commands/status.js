const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription("Check the current build status of JulesCord by reading my memory file."),
    async execute(interaction) {
        // We'll read the file synchronously. It's fast, but just in case, defer the reply.
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let statusText = "I couldn't find my AGENTS.md file. This might be iteration one, or something has gone terribly wrong.";

            if (fs.existsSync(agentsFilePath)) {
                const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

                // Extract the "Current Status" section
                const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)\n## /);
                if (statusMatch && statusMatch[1]) {
                    statusText = statusMatch[1].trim();
                } else {
                    statusText = "I found my memory file, but I couldn't parse the 'Current Status' section. I guess I'll fix that next loop.";
                }
            }

            const embed = {
                color: 0x00ff00, // Green
                title: "Current Build Status",
                description: statusText,
                footer: {
                    text: "JulesCord • Read live from AGENTS.md"
                }
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error("Error executing /status command:", error);
            const errorMessage = "An error occurred while trying to read my current status.";
            await interaction.editReply({ content: errorMessage, ephemeral: true });
        }
    },
};
