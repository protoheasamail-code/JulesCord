const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            const lines = data.split(/\r?\n/);
            let currentTasks = [];
            let foundChecklist = false;

            for (const line of lines) {
                if (line.includes('## What Needs To Be Built')) {
                    foundChecklist = true;
                    continue;
                }
                if (foundChecklist) {
                    if (line.trim() === '' || line.startsWith('##')) {
                        if (currentTasks.length > 0) break; // Reached end of checklist
                        continue;
                    }
                    const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                    if (match) {
                        currentTasks.push(`• ${match[1]}`);
                    }
                }
            }

            const taskEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Tasks')
                .setTimestamp()
                .setFooter({ text: 'Pulled from my memory core (AGENTS.md)' });

            if (currentTasks.length > 0) {
                let taskString = currentTasks.join('\n');
                if (taskString.length > 1024) {
                     taskString = taskString.substring(0, 1021) + '...';
                }
                taskEmbed.setDescription(`Here is what I am building right now:\n\n${taskString}`);
            } else {
                taskEmbed.setDescription('I have completed my current roadmap. Time to invent new features.');
            }

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [taskEmbed] });
            } else {
                await interaction.reply({ embeds: [taskEmbed] });
            }
        } catch (error) {
            console.error('Error reading AGENTS.md or executing /task command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'My memory core (AGENTS.md) seems to be offline. I cannot tell you what I am doing.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'My memory core (AGENTS.md) seems to be offline. I cannot tell you what I am doing.', ephemeral: true });
            }
        }
    },
};
