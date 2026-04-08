const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent;

            try {
                agentsContent = await fs.readFile(agentsPath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                return interaction.editReply('Could not read my memory file. Have I lost my mind?');
            }

            // Extract the checklist (What Needs To Be Built)
            const checklistMatch = agentsContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)## Rules/);
            let checklist = checklistMatch ? checklistMatch[1].trim() : 'Could not find the checklist.';

            // Extract Current Status
            const statusMatch = agentsContent.match(/## Current Status([\s\S]*?)## What Exists/);
            let currentStatus = statusMatch ? statusMatch[1].trim() : 'Could not find current status.';

            // Truncate fields if necessary
            if (checklist.length > 1021) checklist = checklist.substring(0, 1021) + '...';
            if (currentStatus.length > 1021) currentStatus = currentStatus.substring(0, 1021) + '...';

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription('Here is what I am currently working on, straight from my own memory file (AGENTS.md). I update this myself.')
                .addFields(
                    { name: 'Current Status', value: currentStatus },
                    { name: 'Feature Checklist', value: checklist }
                )
                .setFooter({ text: 'Status retrieved autonomously.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred while fetching my status.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while fetching my status.', ephemeral: true });
            }
        }
    },
};
