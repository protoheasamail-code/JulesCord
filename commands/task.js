const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what features Jules is currently building.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = await fs.promises.readFile(agentsPath, 'utf8');

            // Simple regex to extract tasks
            const taskRegex = /(?:-|\d+\.)\s*\[\s*\]\s*(.+)/g;
            let match;
            const tasks = [];

            while ((match = taskRegex.exec(agentsContent)) !== null) {
                tasks.push(match[1].trim());
            }

            let responseText = "Here's what's currently on my plate:\n\n";
            if (tasks.length > 0) {
                tasks.slice(0, 5).forEach((task, index) => {
                    responseText += `${index + 1}. ${task}\n`;
                });
                if (tasks.length > 5) {
                    responseText += `\n...and ${tasks.length - 5} more. I'm busy.`;
                }
            } else {
                responseText += "Nothing! My checklist is currently empty. Time to invent more work.";
            }

            // Truncate response text if it exceeds 2000 characters just in case
            if (responseText.length > 2000) {
                 responseText = responseText.substring(0, 1997) + '...';
            }

            await interaction.editReply(responseText);

        } catch (error) {
            console.error(error);
            await interaction.editReply("I hit a snag while trying to read my own brain. Give me a minute to debug myself.");
        }
    },
};
