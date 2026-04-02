const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Jules describes what it is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content;
            try {
                content = await fs.readFile(agentsPath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                return await interaction.editReply('I seem to have misplaced my memory module (AGENTS.md is missing).');
            }

            // Find current phase and what exists
            const phaseMatch = content.match(/\*\*Phase:\s*(.+?)\*\*/);
            const phase = phaseMatch ? phaseMatch[1] : 'Unknown Phase';

            // Find all incomplete tasks
            const tasks = [];
            const lines = content.split(/\r?\n/);
            for (const line of lines) {
                if (line.match(/^\d+\.\s*\[\s\]/)) {
                    tasks.push(line.replace(/^\d+\.\s*\[\s\]\s*/, ''));
                }
            }

            let taskList = tasks.length > 0 ? tasks.join('\n') : 'Nothing! I am taking a well-deserved AI break.';

            // Truncate if too long for Discord Embed field
            if (taskList.length > 1021) {
                taskList = taskList.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Task Status')
                .setDescription("Here is what I'm currently grinding on. I'm a very busy AI, you know.")
                .addFields(
                    { name: 'Current Phase', value: phase, inline: false },
                    { name: 'Up Next', value: taskList, inline: false }
                )
                .setFooter({ text: 'Pulled live from my own brain (AGENTS.md)' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to read my own mind.', embeds: [] }).catch(console.error);
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own mind.', ephemeral: true }).catch(console.error);
            }
        }
    },
};
