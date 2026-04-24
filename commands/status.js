const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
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
            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply('AGENTS.md not found. I might be on iteration 1, give me a minute!');
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract the checklist section
            const listStartMatch = agentsContent.match(/## What Needs To Be Built \(in order\)/);
            if (!listStartMatch) {
                return await interaction.editReply('Could not find the checklist in AGENTS.md.');
            }

            let listContent = agentsContent.substring(listStartMatch.index);
            const nextSectionMatch = listContent.substring(listStartMatch[0].length).match(/\n## /);

            if (nextSectionMatch) {
                listContent = listContent.substring(0, listStartMatch[0].length + nextSectionMatch.index);
            }

            let replyContent = "Here is my current build progress, read directly from my brain (AGENTS.md):\n\n" + listContent;

            if (replyContent.length > 1800) {
                replyContent = replyContent.substring(0, 1797) + '...';
            }

            await interaction.editReply(replyContent);
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'There was an error while reading my status!' });
        }
    },
};
