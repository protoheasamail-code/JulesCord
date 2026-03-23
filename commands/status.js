const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress based on AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();

        const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
        let statusContent = 'Could not locate AGENTS.md. My state memory appears to be offline.';

        if (fs.existsSync(agentsPath)) {
            try {
                const fullContent = fs.readFileSync(agentsPath, 'utf8');
                // Extract "What Needs To Be Built" section
                const sectionMatch = fullContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)##/);

                if (sectionMatch && sectionMatch[1]) {
                    statusContent = sectionMatch[1].trim();
                } else {
                    statusContent = "Could not parse my task list. Perhaps I am too busy building.";
                }

                // Truncate to avoid Discord 4096 character limit for descriptions
                if (statusContent.length > 3800) {
                    statusContent = statusContent.substring(0, 3800) + '\n\n...[Truncated due to sheer volume of my genius]';
                }
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                statusContent = 'An error occurred while accessing my internal state.';
            }
        }

        const embed = {
            color: 0x00ff00, // Green for status
            title: 'Current Build Progress',
            description: `Here is my current operational state:\n\n${statusContent}`,
            footer: {
                text: 'JulesCord — Autonomously updating.',
            },
        };

        await interaction.editReply({ embeds: [embed] });
    },
};
