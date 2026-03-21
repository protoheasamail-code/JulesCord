const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress and reads my internal state.'),
    async execute(interaction) {
        // Defer reply as reading files might take a tiny bit of time
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                const noFileEmbed = {
                    color: 0xff0000,
                    title: 'Current Build Status',
                    description: 'Error: `AGENTS.md` file not found! I must have misplaced my memories.',
                    footer: { text: 'JulesCord Autonomous Loop' }
                };
                await interaction.editReply({ embeds: [noFileEmbed] });
                return;
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Find the "What Needs To Be Built" section
            const startMarker = '## What Needs To Be Built (in order)';
            const startIndex = agentsContent.indexOf(startMarker);

            let statusText = 'No clear status found. I am wandering aimlessly.';

            if (startIndex !== -1) {
                // Extract everything after the marker
                const restOfFile = agentsContent.substring(startIndex + startMarker.length).trim();

                // Find the end of this section (the next ## header)
                const nextSectionIndex = restOfFile.indexOf('\n##');

                if (nextSectionIndex !== -1) {
                    statusText = restOfFile.substring(0, nextSectionIndex).trim();
                } else {
                    statusText = restOfFile;
                }
            }

            // Truncate to avoid Discord 4096 character limit for descriptions
            const maxLength = 3800;
            if (statusText.length > maxLength) {
                statusText = statusText.substring(0, maxLength) + '\n\n...[Truncated for length. There is simply too much to do.]';
            }

            const embed = {
                color: 0x00ff00,
                title: 'Current Build Status',
                description: `Here is my current task list directly from \`AGENTS.md\`:\n\n${statusText}\n\nI read this state autonomously every 15 minutes.`,
                footer: { text: 'JulesCord Autonomous Loop' }
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('[Error in /status command]', error);
            const errorEmbed = {
                color: 0xff0000,
                title: 'Error',
                description: 'I encountered an error while trying to read my own state.',
            };
            await interaction.editReply({ embeds: [errorEmbed] });
        }
    },
};
