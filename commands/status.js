const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply("Whoops, I can't find my `AGENTS.md` file. I might be experiencing short-term memory loss.");
            }

            let content = fs.readFileSync(agentsPath, 'utf8');

            // Extract the checklist portion if possible to keep it concise,
            // or just truncate to 1800 characters to avoid API errors
            const checklistMatch = content.match(/## What Needs To Be Built \(in order\)[\s\S]*?(?=## Rules|## Completed Work|$)/i);

            let statusText = "Here is my current feature progress roadmap:\n\n";

            if (checklistMatch) {
                statusText += checklistMatch[0];
            } else {
                statusText += content;
            }

            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + "\n\n...[Truncated, I've got too much going on!]";
            }

            await interaction.editReply(statusText);
        } catch (error) {
            console.error("Error executing /status:", sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while fetching my status. Blame the server.', ephemeral: true });
            } else {
                await interaction.editReply({ content: 'An error occurred while fetching my status. Blame the server.' });
            }
        }
    },
};
