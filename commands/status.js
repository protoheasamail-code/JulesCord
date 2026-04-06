const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        // Defer the reply to avoid timing out while reading the file
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(process.cwd(), 'AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = await fs.readFile(agentsFilePath, 'utf8');
            } catch (readError) {
                console.error('Could not read AGENTS.md:', readError);
                return await interaction.editReply('Cannot find or read `AGENTS.md`. Am I suffering from amnesia?');
            }

            // Extract the completed tasks and total tasks
            const checkBoxes = agentsContent.match(/\[(x| )\]/gi);
            let progressText = 'Could not parse progress.';
            let percent = 0;
            if (checkBoxes) {
                const total = checkBoxes.length;
                const completed = checkBoxes.filter(box => box.toLowerCase() === '[x]').length;
                percent = Math.round((completed / total) * 100);
                progressText = `${completed}/${total} features built (${percent}% complete).`;
            }

            // Extract what needs to be built section
            const tasksMatch = agentsContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)##/);
            let tasksList = tasksMatch ? tasksMatch[1].trim() : 'Could not find task list.';

            // Truncate to avoid exceeding 1024 character limit for embed fields
            if (tasksList.length > 1021) {
                 tasksList = tasksList.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0x2ECC71) // Green for status
                .setTitle('JulesCord Build Status')
                .setDescription('Reading my own state from `AGENTS.md`. Behold my progress.')
                .addFields(
                    { name: 'Progress Overview', value: progressText },
                    { name: 'Current Tasks', value: tasksList }
                )
                .setFooter({ text: 'Still in the loop.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            await interaction.editReply({ content: 'I encountered an error trying to read my own mind.' });
        }
    },
};