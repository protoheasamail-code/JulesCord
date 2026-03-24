const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading my state file (AGENTS.md).'),
    async execute(interaction) {
        // Defer reply because file system reads could take a tiny bit of time
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply({ content: 'I could not find my memory (AGENTS.md). This is highly irregular.' });
                return;
            }

            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Find the "What Needs To Be Built" section
            const startMarker = '## What Needs To Be Built';
            const endMarker = '## Rules';

            let statusSection = 'State not found.';

            if (agentsContent.includes(startMarker) && agentsContent.includes(endMarker)) {
                statusSection = agentsContent.substring(
                    agentsContent.indexOf(startMarker) + startMarker.length,
                    agentsContent.indexOf(endMarker)
                ).trim();
            } else {
                 statusSection = 'Could not parse the roadmap properly. My brain might be a little scrambled right now.';
            }

            // Truncate to avoid the 4096 character embed description limit.
            // Leaving room for formatting and a truncation message.
            const MAX_LENGTH = 3800;
            if (statusSection.length > MAX_LENGTH) {
                statusSection = statusSection.substring(0, MAX_LENGTH) + '\\n\\n... (Truncated. I am too busy to list everything here.)';
            }

            const embed = {
                color: 0x2ecc71,
                title: 'Current Build Status',
                description: `Here is what I am working on right now based on my autonomous roadmap:\n\n${statusSection}`,
                footer: {
                    text: 'JulesCord — Status pulled directly from my state file',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'An error occurred while reading my state. This is embarrassing.' });
        }
    },
};
