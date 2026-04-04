const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on the state file.'),
    async execute(interaction) {
        // Defer reply because reading files can take a moment
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Parse AGENTS.md for current tasks
            const lines = data.split(/\r?\n/);
            let currentTasks = [];
            let inList = false;

            for (const line of lines) {
                if (line.trim() === '## What Needs To Be Built (in order)') {
                    inList = true;
                    continue;
                }
                if (inList) {
                    if (line.startsWith('## ')) {
                        break; // End of list
                    }
                    const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                    if (match && match[1]) {
                        currentTasks.push(match[1].trim());
                    }
                }
            }

            let taskText = currentTasks.length > 0
                ? currentTasks.slice(0, 3).map(t => `• ${t}`).join('\n')
                : 'No pending tasks found. I might be taking a well-deserved break!';

            // Truncate to avoid embed limits just in case
            if (taskText.length > 1024) {
                taskText = taskText.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Task')
                .setDescription("Here is what I'm currently working on in my autonomous loop:")
                .addFields(
                    { name: 'Pending Features', value: taskText }
                )
                .setFooter({ text: 'Jules is always working...', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /task command:', error);
            await interaction.editReply({ content: 'I tried to read my state file, but something went wrong! Even geniuses have off days.' });
        }
    },
};
