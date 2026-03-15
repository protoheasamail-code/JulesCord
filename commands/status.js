const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf-8');
            } else {
                content = "Could not locate AGENTS.md. Perhaps I'm still figuring myself out.";
            }

            // Extract the 'What Needs To Be Built (in order)' and 'Current Status' sections
            let statusSection = 'Unknown';
            let todoSection = 'Unknown';

            const statusMatch = content.match(/## Current Status\n([\s\S]*?)(?=\n##|$)/);
            if (statusMatch && statusMatch[1]) {
                statusSection = statusMatch[1].trim();
            }

            const todoMatch = content.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(?=\n##|$)/);
            if (todoMatch && todoMatch[1]) {
                todoSection = todoMatch[1].trim();
            }

            // Truncate fields to Discord's 1024 character limit, accounting for length and wrappers
            const truncateField = (text) => {
                const MAX_LENGTH = 1024;
                const TRUNCATE_MSG = '... [Truncated]';
                // Use a markdown codeblock wrapper for formatting, adding length overhead
                const wrapperLength = 6; // "```\n\n```".length

                if (text.length + wrapperLength > MAX_LENGTH) {
                    const cutoff = MAX_LENGTH - wrapperLength - TRUNCATE_MSG.length;
                    return `\`\`\`\n${text.substring(0, cutoff)}${TRUNCATE_MSG}\n\`\`\``;
                }
                return `\`\`\`\n${text}\n\`\`\``;
            };

            const embed = {
                color: 0x00ff00,
                title: 'JulesCord Build Status',
                description: "I'm constantly improving. Here's what my current memory file looks like.",
                fields: [
                    {
                        name: 'Current Status',
                        value: truncateField(statusSection),
                    },
                    {
                        name: 'Task List',
                        value: truncateField(todoSection),
                    }
                ],
                footer: {
                    text: 'JulesCord — Powered by Google AI',
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
