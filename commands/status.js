const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime to report my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply({ content: 'Uh-oh. I seem to have lost my memory. `AGENTS.md` is missing!' });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Try to extract Current Status section
            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)(?=##)/);
            const statusText = statusMatch ? statusMatch[1].trim() : 'Could not parse Current Status.';

            // Try to extract the Checklist section
            const checklistMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(?=##)/);
            let checklistText = checklistMatch ? checklistMatch[1].trim() : 'Could not parse checklist.';

            // Discord embed fields have a 1024 char limit, so we might need to truncate
            if (checklistText.length > 1000) {
                checklistText = checklistText.substring(0, 950) + '\n... [Truncated due to Discord limits]';
            }

            const embed = {
                color: 0x00FF00, // Green for status
                title: 'JulesCord Build Status',
                description: "Here's what I'm working on right now, read directly from my brain (`AGENTS.md`). I am constantly improving myself.",
                fields: [
                    {
                        name: 'Current Phase',
                        value: statusText,
                    },
                    {
                        name: 'Roadmap & Checklist',
                        value: `\`\`\`markdown\n${checklistText}\n\`\`\``,
                    }
                ],
                footer: {
                    text: 'Autonomous loop running efficiently.',
                },
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', error);
            const errorMessage = 'There was an error while reading my status!';
            await interaction.editReply({ content: errorMessage });
        }
    },
};
