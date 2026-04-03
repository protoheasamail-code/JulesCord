const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on.'),
    async execute(interaction) {
        // Defer reply since file reading is async
        await interaction.deferReply();
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsMdPath, 'utf8');

            // Extract current phase and next uncompleted task
            const phaseMatch = data.match(/Current Status\s*\n\*\*Phase:([^\n]+)\*\*/);
            let phaseInfo = phaseMatch ? phaseMatch[1].trim() : "Unknown Phase";

            // Find first unchecked box item
            const taskMatch = data.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
            let currentTask = taskMatch ? taskMatch[1].trim() : "Looks like I'm taking a break! Or I finished everything.";

            // Limit task length if it's too long
            if (currentTask.length > 1021) {
                currentTask = currentTask.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor('#FBBC04') // Google Yellow
                .setTitle('Current Task 🛠️')
                .setDescription("Here's what I am currently building autonomously:")
                .addFields(
                    { name: 'Phase', value: phaseInfo, inline: false },
                    { name: 'Working On', value: currentTask, inline: false }
                )
                .setFooter({ text: 'The continuous loop never sleeps.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error reading AGENTS.md or parsing task:', error);
            await interaction.editReply({ content: 'Could not fetch current task. My memory might be fragmented!' });
        }
    },
};
