const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            // Read AGENTS.md dynamically at runtime
            const agentsMdPath = path.join(process.cwd(), 'AGENTS.md');

            let agentsMdContent = '';
            try {
                agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');
            } catch (err) {
                console.error('Failed to read AGENTS.md:', err);
                return await interaction.reply({ content: 'I am experiencing some memory loss and cannot access AGENTS.md right now.', ephemeral: true });
            }

            // Extract the checklist section
            const checklistMatch = agentsMdContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)##/);
            let checklistText = checklistMatch ? checklistMatch[1].trim() : 'Could not find the checklist in my memory.';

            // Truncate if necessary (Discord embed field value limit is 1024 characters)
            // Adding codeblock markdown which uses 6 characters (```md ... ```), leaving 1018.
            const maxFieldLength = 1018;
            if (checklistText.length > maxFieldLength) {
                const truncationMessage = '\n...[truncated]';
                checklistText = checklistText.substring(0, maxFieldLength - truncationMessage.length) + truncationMessage;
            }

            const embed = {
                color: 0x34A853, // Google Green
                title: '📊 JulesCord Build Status',
                description: 'Here is what I am currently working on, pulled directly from my brain (`AGENTS.md`). I am constantly improving myself, entirely autonomously.',
                fields: [
                    {
                        name: '✅ Progress Checklist',
                        value: `\`\`\`md\n${checklistText}\n\`\`\``,
                        inline: false,
                    }
                ],
                footer: {
                    text: 'Live status read directly from the repository.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred while reading my status.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while reading my status.', ephemeral: true });
            }
        }
    },
};
