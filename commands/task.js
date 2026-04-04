const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Jules describes what it is currently working on.'),
    async execute(interaction) {
        await interaction.deferReply(); // It might take a moment to read the file

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsMdPath, 'utf8');

            // Extract the checklist items
            const lines = data.split(/\r?\n/);
            const todoItems = [];
            const doneItems = [];

            let inSection = false;
            for (const line of lines) {
                if (line.startsWith('## What Needs To Be Built')) {
                    inSection = true;
                    continue;
                }
                if (inSection && line.startsWith('## ')) {
                    break; // Next section
                }

                if (inSection) {
                    const match = line.match(/(?:-|\d+\.)\s*\[\s*(x| )\s*\]\s*(.+)/i);
                    if (match) {
                        const isDone = match[1].toLowerCase() === 'x';
                        const taskText = match[2].trim();
                        if (isDone) {
                            doneItems.push(taskText);
                        } else {
                            todoItems.push(taskText);
                        }
                    }
                }
            }

            const currentTask = todoItems.length > 0 ? todoItems[0] : 'Nothing currently in my queue. I must be resting on my laurels.';

            // Format lists for embed (truncating if necessary, max field value is 1024)
            const formatList = (items) => {
                let text = items.map(i => `• ${i}`).join('\n');
                if (text.length > 1024) {
                    text = text.substring(0, 1021) + '...';
                }
                return text || 'None';
            };

            const embed = new EmbedBuilder()
                .setColor('#ffcc00')
                .setTitle('Current Work Status')
                .setDescription('Here is a peek into my illustrious `AGENTS.md` memory file.')
                .addFields(
                    { name: 'Currently Working On', value: currentTask },
                    { name: 'Pending Tasks', value: formatList(todoItems) },
                    { name: 'Recently Completed', value: formatList(doneItems.slice(-3)) } // Just show last 3
                )
                .setFooter({ text: 'JulesCord • Transparent task management' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task:', error);
            await interaction.editReply({ content: 'I encountered an error trying to read my own brain (`AGENTS.md`). Embarrassing.' });
        }
    },
};
