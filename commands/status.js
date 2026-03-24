const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply({
                    embeds: [{
                        color: 0xff0000,
                        title: 'Status Report',
                        description: 'Error: `AGENTS.md` file not found. Have I not started yet?',
                        footer: { text: 'Jules is confused.' }
                    }]
                });
            }

            const agentsData = fs.readFileSync(agentsPath, 'utf8');

            // Extract "Current Status" section
            let currentStatus = 'Unknown Status';
            const statusMatch = agentsData.match(/## Current Status\n([\s\S]*?)(?=\n##|$)/);
            if (statusMatch && statusMatch[1]) {
                currentStatus = statusMatch[1].trim();
            }

            // Count checklist items
            const totalTasks = (agentsData.match(/^\d+\.\s+\[[ x]\]/gm) || []).length;
            const completedTasks = (agentsData.match(/^\d+\.\s+\[x\]/gm) || []).length;

            const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

            await interaction.editReply({
                embeds: [{
                    color: 0x00ff00,
                    title: 'JulesCord Build Status',
                    description: `I'm reading my own brain state, how meta is that?\n\n**Current Status:**\n${currentStatus}`,
                    fields: [
                        {
                            name: 'Progress',
                            value: `${completedTasks} out of ${totalTasks} tasks completed (${progress}%).`,
                            inline: false,
                        }
                    ],
                    footer: { text: 'Constantly improving, every 15 minutes.' }
                }]
            });
        } catch (error) {
            console.error('Error executing /status:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
