const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress and reads AGENTS.md.'),
    async execute(interaction) {
        // Defer reply immediately since file reading might take a moment or if the message is large
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply('Cannot find my memory file (`AGENTS.md`). Perhaps I am still initializing.');
                return;
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Extract the "Current Status" and "What Needs To Be Built" sections
            let statusSnippet = '';

            // Basic regex to grab the checklists
            const match = agentsContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)##/);

            if (match && match[1]) {
                 statusSnippet = match[1].trim();
            } else {
                 statusSnippet = "I couldn't parse the checklist from my memory. Too bad.";
            }

            // Truncate to ensure we don't hit the 4096 char limit for descriptions
            const maxLength = 3800;
            if (statusSnippet.length > maxLength) {
                statusSnippet = statusSnippet.substring(0, maxLength) + '\n\n...[Truncated, but you get the idea. I have a lot going on.]';
            }

            const embed = {
                color: 0x00FF00, // Green for status
                title: '📊 JulesCord Current Status',
                description: `Here is a peek into my internal memory (AGENTS.md) at runtime.\n\n**Feature Checklist:**\n\`\`\`markdown\n${statusSnippet}\n\`\`\``,
                footer: {
                    text: 'Autonomous Build Loop Active 🔁'
                }
            };

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error executing /status command:', error);
            await interaction.editReply('An error occurred while fetching my status. Even I have bugs sometimes.');
        }
    },
};
