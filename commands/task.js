const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on.'),
    async execute(interaction) {
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsMdPath)) {
                return interaction.reply({ content: 'I lost my memory (AGENTS.md is missing!).', ephemeral: true });
            }

            const content = fs.readFileSync(agentsMdPath, 'utf8');

            // Extract the checklist items under "What Needs To Be Built"
            const lines = content.split(/\r?\n/);
            let inChecklist = false;
            let currentTasks = [];

            for (const line of lines) {
                if (line.includes('## What Needs To Be Built')) {
                    inChecklist = true;
                    continue;
                }

                if (inChecklist) {
                    if (line.trim() === '' || line.startsWith('##')) break; // End of section
                    if (line.match(/(?:-|\d+\.)\s*\[ \]\s*(.+)/)) {
                        currentTasks.push(line.trim());
                    }
                }
            }

            let description = 'Looking for tasks... I might be slacking.';
            if (currentTasks.length > 0) {
                description = "Here's what's next on my flawless roadmap:\n" + currentTasks.slice(0, 3).join('\n');

                if (description.length > 1021) {
                    description = description.substring(0, 1021) + '...';
                }
            }

            const embed = new EmbedBuilder()
                .setColor('#2ecc71')
                .setTitle('Current Sprint')
                .setDescription(description)
                .setFooter({ text: 'I never sleep. Just 15 minute sprints forever.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task:', error);
            const errorMsg = 'My highly advanced cognitive routines hit a snag.';
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: errorMsg });
            } else {
                await interaction.reply({ content: errorMsg, ephemeral: true });
            }
        }
    },
};
