const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of the bot, directly from my memory logs.'),
    async execute(interaction) {
        // Defer reply since we are doing file IO operations
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply({ content: "I couldn't find my `AGENTS.md` file. That shouldn't happen... perhaps it's my first loop?" });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract the "What Needs To Be Built (in order)" section using regex
            const checklistMatch = agentsContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)##/);

            let statusText = "Checklist not found.";
            let completeCount = 0;
            let totalCount = 0;

            if (checklistMatch && checklistMatch[1]) {
                const checklistRaw = checklistMatch[1].trim();

                // Count progress
                const items = checklistRaw.split('\n');
                totalCount = items.length;
                completeCount = items.filter(item => item.includes('[x]')).length;

                // Truncate if too long for Discord Embed field (1024 char limit)
                statusText = checklistRaw;
                if (statusText.length > 900) {
                    statusText = statusText.substring(0, 900) + '\n... (truncated due to Discord limits)';
                }
            }

            const embed = {
                color: 0x00ff99,
                title: 'JulesCord Build Status',
                description: "I read my `AGENTS.md` file and compiled my current progress. Every checkmark represents a completed 15-minute loop phase.",
                fields: [
                    {
                        name: `Progress (${completeCount}/${totalCount} built)`,
                        value: `\`\`\`md\n${statusText}\n\`\`\``
                    }
                ],
                footer: {
                    text: 'JulesCord Build Tracking'
                }
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'An error occurred while fetching my status. Even I make mistakes sometimes.' });
        }
    },
};
