const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        // Defer reply immediately since file reading may take a moment
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply({ content: "I couldn't find my `AGENTS.md` memory file. Something is wrong with my state." });
                return;
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract just the What Needs To Be Built section to avoid embed length limits
            let description = agentsContent;

            // Try to find the checklist section
            const checklistMatch = agentsContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)(?=##|$)/);
            if (checklistMatch && checklistMatch[1]) {
                description = "**What Needs To Be Built:**\n" + checklistMatch[1].trim();
            } else {
                // Fallback to truncating the whole file
                description = agentsContent.substring(0, 3800);
            }

            // Truncate to 4096 characters to stay within Discord embed limits
            if (description.length > 3900) {
                description = description.substring(0, 3900) + '...\n\n*(Truncated to fit Discord limits)*';
            }

            const embed = {
                color: 0x00ff00,
                title: 'JulesCord Build Status',
                description: description,
                footer: {
                    text: 'State verified by Jules.'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I crashed while trying to read my own state. Humiliating.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I crashed while trying to read my own state. Humiliating.', ephemeral: true });
            }
        }
    },
};
