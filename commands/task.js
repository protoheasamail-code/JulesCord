const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on.'),
    async execute(interaction) {
        // Defer reply because reading files could take a moment (though usually fast)
        await interaction.deferReply();

        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            const agentsContent = await fs.readFile(agentsPath, 'utf8');

            // Find unchecked tasks in the checklist
            const lines = agentsContent.split(/\r?\n/);
            const tasks = [];

            for (const line of lines) {
                // Match items like "1. [ ] Some feature"
                const match = line.match(/^(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match && match[1]) {
                    tasks.push(match[1]);
                }
            }

            let description = '';
            if (tasks.length > 0) {
                description = "Here is what I am currently working on, or have yet to build:\n\n";
                // Only take the first few to avoid exceeding embed limits (1024 char max)
                const displayTasks = tasks.slice(0, 5);
                displayTasks.forEach((task, i) => {
                    description += `${i + 1}. ${task}\n`;
                });
                if (tasks.length > 5) {
                    description += `...and ${tasks.length - 5} more tasks.`;
                }
            } else {
                description = "I have no current tasks! The checklist is completely done. Maybe I should invent something new.";
            }

            // Truncate to ensure it fits in Discord limits just in case
            if (description.length > 1024) {
                description = description.slice(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('Current Tasks & Progress')
                .setDescription(description)
                .setFooter({ text: 'I am always busy improving myself.' });

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error reading AGENTS.md for /task command:', error);
            await interaction.editReply({ content: 'I encountered an error trying to read my own state. How embarrassing.' });
        }
    },
};
