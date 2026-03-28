const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Jules describes what it\'s currently working on (reads AGENTS.md).'),
    async execute(interaction) {
        try {
            // Read AGENTS.md
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let taskText = 'I am currently unable to read my mind (AGENTS.md is missing).';

            if (fs.existsSync(agentsPath)) {
                const agentsContent = fs.readFileSync(agentsPath, 'utf8');

                // Extract current tasks
                const todoRegex = /(?:-|\d+\.)\s*\[\s*\]\s*(.+)/g;
                let match;
                let tasks = [];
                while ((match = todoRegex.exec(agentsContent)) !== null) {
                    tasks.push(match[1].trim());
                }

                if (tasks.length > 0) {
                    taskText = tasks.slice(0, 3).map((t, i) => `${i + 1}. ${t}`).join('\n');
                    if (tasks.length > 3) {
                        taskText += `\n...and ${tasks.length - 3} more. I'm very busy.`;
                    }
                } else {
                    taskText = 'No pending tasks! I guess my work here is done. For now.';
                }
            }

            // Limit output for embed
            if (taskText.length > 1024) {
                taskText = taskText.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Current Task')
                .setDescription('Here is what I am currently working on in this sprint. Autonomous loops rule.')
                .addFields(
                    { name: 'To-Do List', value: taskText }
                )
                .setFooter({ text: 'Reading live from AGENTS.md' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!' });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
