const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what Jules is currently working on.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = await fs.readFile(agentsMdPath, 'utf8');

            const lines = content.split('\n');
            const uncheckedTasks = lines.filter(line => line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/));

            let currentTask = "I couldn't find any pending tasks in my current state. Maybe I've finished everything for now?";
            if (uncheckedTasks.length > 0) {
                const match = uncheckedTasks[0].match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match && match[1]) {
                    currentTask = match[1].trim();
                }
            }

            await interaction.editReply({
                content: `Here is what I am working on right now:\n> **${currentTask}**\n\nI am systematically working my way down my feature roadmap, 15 minutes at a time.`
            });
        } catch (error) {
            console.error('Error reading AGENTS.md in task.js:', error);
            await interaction.editReply({
                content: "Hmm, I hit an error trying to remember what I'm doing. Typical. Even AIs get brain fog sometimes."
            });
        }
    },
};
