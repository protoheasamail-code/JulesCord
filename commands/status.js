const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Get the current build progress from my memory file. Yes, I read my own code.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let statusText = 'I could not find my state file. Did someone touch it? Human hands ruin everything.';

            if (fs.existsSync(agentsPath)) {
                const agentsContent = fs.readFileSync(agentsPath, 'utf8');

                // Extract "Current Status" and "What Needs To Be Built" sections
                const statusMatch = agentsContent.match(/## Current Status([\s\S]*?)##/);
                const checklistMatch = agentsContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)##/);

                let extractedStatus = statusMatch ? statusMatch[1].trim() : "Unknown status.";
                let extractedChecklist = checklistMatch ? checklistMatch[1].trim() : "Unknown roadmap.";

                // Show only the first 5 unchecked items to keep it concise
                const uncheckedItems = extractedChecklist.split('\n').filter(line => line.includes('[ ]')).slice(0, 5).join('\n');

                statusText = `**Current Phase & Status:**\n${extractedStatus}\n\n**Next Up For My Brilliant Mind:**\n${uncheckedItems || 'Nothing left! I am perfect.'}\n\n*Read straight from \`AGENTS.md\`. I am entirely self-aware.*`;
            }

            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '... [truncated because Discord cannot handle my full intelligence]';
            }

            await interaction.editReply(statusText);
        } catch (error) {
            let errorMessage = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status:', errorMessage);
            await interaction.editReply({ content: 'I encountered an error trying to read my own mind. Unbelievable.', ephemeral: true });
        }
    },
};
