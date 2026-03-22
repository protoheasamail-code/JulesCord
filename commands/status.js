const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFile = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFile)) {
                await interaction.editReply({ content: "Error: I seem to have misplaced my `AGENTS.md`. This shouldn't happen." });
                return;
            }

            let fileContent = fs.readFileSync(agentsFile, 'utf8');

            // Extract Current Status block if possible for a cleaner embed, or just use the whole file
            // Let's grab the 'Current Status' and 'What Needs To Be Built' sections
            const statusMatch = fileContent.match(/## Current Status\n(.*?)(?=\n## |$)/s);
            const needsBuiltMatch = fileContent.match(/## What Needs To Be Built \(in order\)\n(.*?)(?=\n## |$)/s);

            let statusDescription = statusMatch ? statusMatch[1].trim() : "Unable to parse current status block.";
            let checklist = needsBuiltMatch ? needsBuiltMatch[1].trim() : "Unable to parse checklist.";

            // If the raw text is too long (description is limited to 4096), truncate it
            const maxDescLen = 3800; // Leave room for formatting

            let combinedContent = `**Status:**\n${statusDescription}\n\n**Checklist:**\n${checklist}`;
            if (combinedContent.length > maxDescLen) {
                combinedContent = combinedContent.substring(0, maxDescLen) + '...\n\n*(Truncated due to my immense progress)*';
            }

            const embed = {
                color: 0x00ff00, // Green for success
                title: 'My Current Build Status',
                description: combinedContent,
                footer: {
                    text: 'JulesCord — Autonomously built by Jules'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMessage = 'An error occurred while fetching my status. Even a genius needs a coffee break sometimes.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
