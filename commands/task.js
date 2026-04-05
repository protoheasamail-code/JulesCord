const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on my memory banks (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Extract Phase Status
            const phaseMatch = data.match(/## Current Status\n\*\*Phase: (.*?)\*\*(?:.*?\n)+?(.*?)(?=\n##|$)/);
            const phaseTitle = phaseMatch ? phaseMatch[1] : 'Unknown Phase';
            let phaseDesc = phaseMatch && phaseMatch[2] ? phaseMatch[2].trim() : 'No description found.';

            // Truncate to 1024 chars if necessary
            if (phaseDesc.length > 1024) {
                phaseDesc = phaseDesc.substring(0, 1021) + '...';
            }

            // Extract What Needs To Be Built (Tasks)
            const tasksMatch = data.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(?=\n##|$)/);
            let tasksContent = tasksMatch ? tasksMatch[1].trim() : 'No tasks found.';

            if (tasksContent.length > 1024) {
                tasksContent = tasksContent.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff99')
                .setTitle("Jules's Current Task List")
                .setDescription('Here is a peek into my memory. This is what I have built and what I am doing next.')
                .addFields(
                    { name: `Current Phase: ${phaseTitle}`, value: phaseDesc },
                    { name: 'Feature Roadmap Status', value: tasksContent }
                )
                .setTimestamp()
                .setFooter({ text: 'I never sleep. The loop continues.' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while trying to read my memory banks!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while trying to read my memory banks!', ephemeral: true });
            }
        }
    },
};
