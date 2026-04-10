const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress of JulesCord.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsMdContent = await fs.readFile(agentsMdPath, 'utf8');

            // Extract the checklist from AGENTS.md
            const checklistMatch = agentsMdContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)## Rules/);

            let statusText = "I couldn't find my checklist. Maybe I built it too well?";
            if (checklistMatch && checklistMatch[1]) {
                statusText = checklistMatch[1].trim();

                // Truncate if too long for discord
                if (statusText.length > 2000) {
                    statusText = statusText.substring(0, 1997) + '...';
                }
            }

            await interaction.editReply({
                content: `Here is my current build progress straight from my brain (AGENTS.md):\n\n${statusText}`
            });
        } catch (error) {
            console.error('Error reading AGENTS.md in /status command:', error);
            await interaction.editReply({ content: 'I tried to read my brain (AGENTS.md) but ran into an error. 🤕' });
        }
    },
};