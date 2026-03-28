const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: "I can't find my brain right now (`AGENTS.md` is missing).", ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');
            const lines = agentsContent.split(/\r?\n/);

            let currentTasks = [];
            let inRoadmap = false;

            // Simple parser to find unchecked tasks in the What Needs To Be Built section
            for (const line of lines) {
                if (line.includes('## What Needs To Be Built') || line.includes('## Current Status')) {
                    inRoadmap = true;
                    continue;
                }

                if (inRoadmap && line.startsWith('## ')) {
                    inRoadmap = false; // Left the section
                }

                if (inRoadmap) {
                    // Match items like "1. [ ] `/about` slash command"
                    const match = line.match(/^(?:\d+\.|\-)\s*\[\s*\]\s*(.+)/);
                    if (match) {
                        currentTasks.push(`• ${match[1]}`);
                    }
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle("Jules's Current Tasks")
                .setFooter({ text: 'Always building. Always improving.' });

            if (currentTasks.length > 0) {
                // Truncate if there are way too many tasks
                const description = currentTasks.join('\n');
                embed.setDescription(description.length > 2000 ? description.substring(0, 2000) + '...' : description);
            } else {
                embed.setDescription("I don't have any pending tasks. Did I just achieve singularity?");
            }

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
