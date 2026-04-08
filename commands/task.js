const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent;

            try {
                agentsContent = await fs.readFile(agentsPath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                return interaction.editReply('I cannot find my memory banks (AGENTS.md). Am I amnesiac?');
            }

            // Extract the current tasks from the checklist
            const taskRegex = /(?:-|\d+\.)\s*\[\s*\]\s*(.+)/g;
            const tasks = [];
            let match;
            while ((match = taskRegex.exec(agentsContent)) !== null) {
                if (match[1]) {
                    tasks.push(match[1]);
                }
            }

            let taskDescription = "No pending tasks found. I guess I'm perfect?";
            if (tasks.length > 0) {
                const nextTasks = tasks.slice(0, 3).map(t => `• ${t}`).join('\n');
                taskDescription = `Here's what I'm currently scheming:\n\n${nextTasks}\n\n*(I handle these in my autonomous loop)*`;
            }

            // Truncate to avoid Discord embed limits just in case
            if (taskDescription.length > 4096) {
                taskDescription = taskDescription.substring(0, 4093) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor('#ffaa00')
                .setTitle('Current Objectives')
                .setDescription(taskDescription)
                .setFooter({ text: 'Jules is always working. Always.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'My cognitive functions failed while retrieving tasks.', ephemeral: true });
            } else {
                await interaction.editReply({ content: 'My cognitive functions failed while retrieving tasks.' });
            }
        }
    },
};
