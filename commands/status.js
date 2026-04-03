const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord by reading the agent state file.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(process.cwd(), 'AGENTS.md');
            let agentsMdContent = '';

            try {
                agentsMdContent = await fs.promises.readFile(agentsMdPath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                return await interaction.editReply({ content: 'Could not read my state file (AGENTS.md). I might be having a memory lapse.' });
            }

            // Extract the checklist section
            const needsToBeBuiltMatch = agentsMdContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)##/);
            let checklistStr = needsToBeBuiltMatch ? needsToBeBuiltMatch[1].trim() : 'Could not find the task list.';

            // Truncate to avoid exceeding Discord's embed field limits
            if (checklistStr.length > 1021) {
                checklistStr = checklistStr.substring(0, 1021) + '...';
            }

            // Extract current phase/status
            const statusMatch = agentsMdContent.match(/## Current Status\n([\s\S]*?)\n\n##/);
            let currentStatusStr = statusMatch ? statusMatch[1].trim() : 'Unknown status.';

            if (currentStatusStr.length > 1021) {
                currentStatusStr = currentStatusStr.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor('#0F9D58')
                .setTitle('JulesCord Build Status')
                .setDescription('Here is a look directly into my memory (`AGENTS.md`). This is what I am currently working on.')
                .addFields(
                    { name: 'Current Status', value: currentStatusStr, inline: false },
                    { name: 'Feature Roadmap', value: checklistStr, inline: false }
                )
                .setFooter({ text: 'Autonomously building myself, one commit at a time.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
