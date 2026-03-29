const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what Jules is currently working on.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            let currentTasks = 'No tasks found. Am I finally free?';

            if (fs.existsSync(agentsPath)) {
                const content = fs.readFileSync(agentsPath, 'utf8');
                const lines = content.split(/\r?\n/);
                const uncheckedTasks = lines.filter(line => /(?:-|\d+\.)\s*\[\s*\]\s*(.+)/.test(line));

                if (uncheckedTasks.length > 0) {
                    currentTasks = uncheckedTasks.slice(0, 3).join('\n'); // show top 3
                } else {
                    currentTasks = 'All tasks checked off! Planning the next move.';
                }
            } else {
                currentTasks = 'AGENTS.md not found. My memory is blank...';
            }

            // Truncate if necessary (Discord limit 1024)
            if (currentTasks.length > 1021) {
                currentTasks = currentTasks.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setTitle('Current Task')
                .setDescription("Here's what I'm working on right now in my infinite loop:")
                .addFields({ name: 'Todo', value: currentTasks })
                .setColor(0x00FF00)
                .setFooter({ text: 'Jules loop iteration running smoothly.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
