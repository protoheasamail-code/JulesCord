const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                 return await interaction.editReply({ content: 'Uh oh. I could not find my AGENTS.md file. This means I have lost my memory. Send help.' });
            }

            const agentsFileContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Parse AGENTS.md to extract "Current Status" and checklist
            const currentStatusMatch = agentsFileContent.match(/## Current Status\n(.*?)(?=\n##|$)/s);
            const currentStatus = currentStatusMatch ? currentStatusMatch[1].trim() : 'Unknown';

            const checklistMatch = agentsFileContent.match(/## What Needs To Be Built \(in order\)\n(.*?)(?=\n##|$)/s);
            let checklistItems = [];
            if (checklistMatch) {
                const lines = checklistMatch[1].split('\n').filter(line => line.trim().length > 0);
                for (const line of lines) {
                    checklistItems.push(line.trim());
                }
            }

            let checklistText = checklistItems.join('\n');
            if (checklistText.length > 1000) {
                 checklistText = checklistText.substring(0, 997) + '...';
            }

            const embed = {
                title: 'Jules Build Status',
                description: `**Current Status:**\n${currentStatus}`,
                color: 0x34A853, // Google Green
                fields: [
                    {
                        name: 'Checklist',
                        value: checklistText || 'No checklist found.',
                    }
                ],
                footer: {
                    text: 'Checking off tasks, one iteration at a time.',
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
