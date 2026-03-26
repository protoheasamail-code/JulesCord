const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to dynamically report the current build progress.'),
    async execute(interaction) {
        // Acknowledge the interaction early to prevent timeouts
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply('Error: `AGENTS.md` could not be found. Did someone delete my memory?');
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract Phase Status
            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)\n##/);
            const currentStatus = statusMatch ? statusMatch[1].trim() : 'Unknown Phase';

            // Extract checklist tasks
            const checklistMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)\n##/);
            const checklistLines = checklistMatch ? checklistMatch[1].trim().split('\n') : [];

            const completedTasks = checklistLines.filter(line => line.includes('[x]'));
            const pendingTasks = checklistLines.filter(line => line.includes('[ ]'));

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('📊 JulesCord Build Status')
                .setDescription(currentStatus.substring(0, 3800)) // ensure limits
                .addFields(
                    { name: `✅ Completed Tasks (${completedTasks.length})`, value: completedTasks.slice(-3).join('\n') || 'None yet.', inline: false },
                    { name: `⏳ Next Up (${pendingTasks.length})`, value: pendingTasks.slice(0, 3).join('\n') || 'All done! Awaiting new ideas.', inline: false }
                )
                .setTimestamp()
                .setFooter({ text: 'Reading live from AGENTS.md' });

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            await interaction.editReply('An error occurred while trying to read my internal state.');
        }
    },
};
