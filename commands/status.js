const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            // Extract the checklist portion
            const checklistStart = content.indexOf('## What Needs To Be Built (in order)');
            const checklistEnd = content.indexOf('## Rules');

            if (checklistStart !== -1 && checklistEnd !== -1) {
                content = content.substring(checklistStart, checklistEnd).trim();
            }

            // Sanitize backticks to avoid breaking Discord code blocks
            content = content.replace(/`/g, '\\`');

            // Truncate to prevent API errors
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n(Truncated for length)';
            }

            await interaction.editReply(`Here is my current build progress:\n\n${content}`);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Whoops, I could not read my memory right now. My bad.');
        }
    },
};
