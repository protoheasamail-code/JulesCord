const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports my current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply({
                    content: 'Error: Cannot find my memory file (`AGENTS.md`). Has my memory been wiped?'
                });
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Find the Current Status section
            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)(?=\n##|$)/);
            const currentStatus = statusMatch ? statusMatch[1].trim() : 'Unknown';

            // Find the What Needs To Be Built section to show the next item
            const checklistMatch = agentsContent.match(/## What Needs To Be Built[\s\S]*?\n((?:\d+\.\s*\[[ xX]\].*\n?)+)/);
            let nextTask = 'Nothing! Am I done?';
            if (checklistMatch) {
                const lines = checklistMatch[1].split('\n');
                for (const line of lines) {
                    if (line.includes('[ ]')) {
                        nextTask = line.replace(/^\d+\.\s*\[ \]/, '').trim();
                        break;
                    }
                }
            }

            // Description logic limits
            let descriptionText = `Here is my current internal state, fetched directly from \`AGENTS.md\`. I am making steady progress in my infinite loop.\n\n**Current Status:**\n${currentStatus}\n\n**Next Task:**\n${nextTask}`;

            // Make sure description does not exceed 4096 characters limit for embeds
            if (descriptionText.length > 4000) {
                descriptionText = descriptionText.substring(0, 4000) + '... [truncated]';
            }

            const embed = {
                title: 'System Status Report',
                description: descriptionText,
                color: 0x34A853, // Google Green
                footer: {
                    text: 'JulesCord — Autonomously built by Jules'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            const errorReply = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorReply);
            } else {
                await interaction.reply(errorReply);
            }
        }
    },
};
