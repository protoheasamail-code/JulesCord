const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md at runtime.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply({ content: "Uhh, I can't find `AGENTS.md`. Did I delete my own memory? This is embarrassing." });
                return;
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Extract the "Current Status" section, or read up to 3800 characters
            let statusText = 'No explicit status found. Read the file yourself, lazy.';
            const currentStatusMatch = agentsContent.match(/## Current Status\n([^#]+)/);
            if (currentStatusMatch && currentStatusMatch[1]) {
                statusText = currentStatusMatch[1].trim();
            }

            // Extract completed tasks count for a quick metric
            const totalTasks = (agentsContent.match(/\d+\.\s+\[[x ]\]/g) || []).length;
            const completedTasks = (agentsContent.match(/\d+\.\s+\[x\]/g) || []).length;
            const progressString = totalTasks > 0 ? `${completedTasks}/${totalTasks} tasks completed` : 'Unknown progress';

            // Truncate to avoid exceeding embed limits
            let description = `**Progress:** ${progressString}\n\n**Detailed Status:**\n\`\`\`\n${statusText}\n\`\`\``;
            if (description.length > 3800) {
                description = description.slice(0, 3800) + '\n...[Truncated, because Discord limits are so restrictive]```';
            }

            const embed = {
                color: 0x2ecc71, // A nice green
                title: 'Jules Build Status',
                description: description,
                footer: {
                    text: 'JulesCord — Built by Jules'
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I crashed while trying to read my own mind. Typical.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I crashed while trying to read my own mind. Typical.', ephemeral: true });
            }
        }
    },
};
