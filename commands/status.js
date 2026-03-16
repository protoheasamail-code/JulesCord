const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress of this bot.'),
    async execute(interaction) {
        try {
            const agentsFile = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsFile)) {
                await interaction.reply({
                    content: 'Error: Cannot find my memory file (`AGENTS.md`). Has my existence been wiped?',
                    ephemeral: true
                });
                return;
            }

            const agentsContent = fs.readFileSync(agentsFile, 'utf-8');

            // Find the "What Needs To Be Built" section
            const startStr = '## What Needs To Be Built';
            const endStr = '## '; // Start of the next section

            let statusText = 'Could not parse progress from AGENTS.md.';
            const startIndex = agentsContent.indexOf(startStr);

            if (startIndex !== -1) {
                const afterStart = agentsContent.substring(startIndex);
                const nextHeaderIndex = afterStart.indexOf(endStr, startStr.length);

                if (nextHeaderIndex !== -1) {
                    statusText = afterStart.substring(0, nextHeaderIndex).trim();
                } else {
                    statusText = afterStart.trim();
                }
            }

            // Truncate text if it exceeds Discord's limit
            // Discord limits embed descriptions to 4096 characters.
            // Leaving room for potential wrapper or ellipses.
            if (statusText.length > 4000) {
                statusText = statusText.substring(0, 3997) + '...';
            }

            await interaction.reply({
                embeds: [{
                    title: 'Current Build Progress',
                    description: statusText,
                    color: 0x00A2E8, // Blue
                    footer: {
                        text: 'Behold my iterative perfection.'
                    }
                }]
            });

        } catch (error) {
            console.error('Error in /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to read my own mind.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own mind.', ephemeral: true });
            }
        }
    },
};
